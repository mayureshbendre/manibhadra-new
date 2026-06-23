from fastapi import FastAPI, APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.hash import bcrypt
from jose import jwt, JWTError
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timedelta, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Auth config
SECRET_KEY = os.environ.get('JWT_SECRET', 'manibhadra-luxury-secret-change-me-in-prod')
JWT_ALGO = 'HS256'
TOKEN_EXP_MIN = 60 * 24 * 7  # 1 week
ADMIN_EMAIL_DEFAULT = 'admin@manibhadrastone.com'
ADMIN_PASSWORD_DEFAULT = 'Manibhadra@2026'

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/admin/login")

app = FastAPI(title="Manibhadra Stone API")
api_router = APIRouter(prefix="/api")


# ---------------- Models ----------------
def now_iso():
    return datetime.now(timezone.utc).isoformat()


class Inquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    interest: Optional[str] = None
    message: str
    created_at: str = Field(default_factory=now_iso)
    status: str = "new"


class InquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    interest: Optional[str] = None
    message: str


class InquiryStatusUpdate(BaseModel):
    status: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class AdminPublic(BaseModel):
    id: str
    email: str


class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str  # granite | marble | tiles | sanitary
    origin: Optional[str] = None
    finish: Optional[str] = None
    description: Optional[str] = None
    image_url: str
    featured: bool = False
    created_at: str = Field(default_factory=now_iso)


class ProductCreate(BaseModel):
    name: str
    category: str
    origin: Optional[str] = None
    finish: Optional[str] = None
    description: Optional[str] = None
    image_url: str
    featured: bool = False


# ---------------- Auth helpers ----------------
def create_token(sub: str) -> str:
    payload = {
        "sub": sub,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=TOKEN_EXP_MIN),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=JWT_ALGO)


async def get_current_admin(token: str = Depends(oauth2_scheme)):
    try:
        data = jwt.decode(token, SECRET_KEY, algorithms=[JWT_ALGO])
        sub = data.get("sub")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    admin = await db.admins.find_one({"id": sub}, {"_id": 0})
    if not admin:
        raise HTTPException(status_code=401, detail="Admin not found")
    return admin


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "Manibhadra Stone LLP API"}


@api_router.post("/admin/login", response_model=TokenResponse)
async def admin_login(req: LoginRequest):
    admin = await db.admins.find_one({"email": req.email}, {"_id": 0})
    if not admin or not bcrypt.verify(req.password, admin["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return TokenResponse(access_token=create_token(admin["id"]))


@api_router.get("/admin/me", response_model=AdminPublic)
async def admin_me(current=Depends(get_current_admin)):
    return AdminPublic(id=current["id"], email=current["email"])


# Inquiries
@api_router.post("/inquiries", response_model=Inquiry)
async def create_inquiry(payload: InquiryCreate):
    inquiry = Inquiry(**payload.model_dump())
    await db.inquiries.insert_one(inquiry.model_dump())
    return inquiry


@api_router.get("/admin/inquiries", response_model=List[Inquiry])
async def list_inquiries(current=Depends(get_current_admin)):
    items = await db.inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


@api_router.patch("/admin/inquiries/{iid}", response_model=Inquiry)
async def update_inquiry(iid: str, body: InquiryStatusUpdate, current=Depends(get_current_admin)):
    res = await db.inquiries.find_one_and_update(
        {"id": iid}, {"$set": {"status": body.status}}, return_document=True, projection={"_id": 0}
    )
    if not res:
        raise HTTPException(404, "Not found")
    return res


@api_router.delete("/admin/inquiries/{iid}")
async def delete_inquiry(iid: str, current=Depends(get_current_admin)):
    r = await db.inquiries.delete_one({"id": iid})
    return {"deleted": r.deleted_count}


# Products
@api_router.get("/products", response_model=List[Product])
async def list_products(category: Optional[str] = None):
    q = {"category": category} if category else {}
    items = await db.products.find(q, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


@api_router.post("/admin/products", response_model=Product)
async def create_product(payload: ProductCreate, current=Depends(get_current_admin)):
    prod = Product(**payload.model_dump())
    await db.products.insert_one(prod.model_dump())
    return prod


@api_router.delete("/admin/products/{pid}")
async def delete_product(pid: str, current=Depends(get_current_admin)):
    r = await db.products.delete_one({"id": pid})
    return {"deleted": r.deleted_count}


# Stats for admin dashboard
@api_router.get("/admin/stats")
async def admin_stats(current=Depends(get_current_admin)):
    total_inq = await db.inquiries.count_documents({})
    new_inq = await db.inquiries.count_documents({"status": "new"})
    products = await db.products.count_documents({})
    return {
        "total_inquiries": total_inq,
        "new_inquiries": new_inq,
        "total_products": products,
    }


# Include + middleware
app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def seed_admin():
    existing = await db.admins.find_one({"email": ADMIN_EMAIL_DEFAULT})
    if not existing:
        await db.admins.insert_one({
            "id": str(uuid.uuid4()),
            "email": ADMIN_EMAIL_DEFAULT,
            "password_hash": bcrypt.hash(ADMIN_PASSWORD_DEFAULT),
            "created_at": now_iso(),
        })
        logger.info("Seeded default admin")

    # Seed demo products idempotently if collection empty
    if await db.products.count_documents({}) == 0:
        demo = [
            {"name": "Imperial Black", "category": "granite", "origin": "India", "finish": "Polished",
             "description": "Deep jet-black granite with subtle silver flecks.",
             "image_url": "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=900&q=80", "featured": True},
            {"name": "Steel Grey", "category": "granite", "origin": "India", "finish": "Leathered",
             "description": "Architectural grey granite, ideal for facades.",
             "image_url": "https://images.unsplash.com/photo-1601106605971-f3d2f1bd0d8a?w=900&q=80", "featured": False},
            {"name": "Galaxy Gold", "category": "granite", "origin": "Brazil", "finish": "Polished",
             "description": "Gold-fleck black granite — gallery-grade slabs.",
             "image_url": "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=900&q=80", "featured": True},
            {"name": "Statuario Veneto", "category": "marble", "origin": "Italy", "finish": "Polished",
             "description": "Crisp white marble with bold grey veining.",
             "image_url": "https://images.unsplash.com/photo-1615873968403-89e068629265?w=900&q=80", "featured": True},
            {"name": "Calacatta Gold", "category": "marble", "origin": "Italy", "finish": "Polished",
             "description": "Warm gold-veined marble — palatial feature surface.",
             "image_url": "https://images.unsplash.com/photo-1618220179428-22790b461013?w=900&q=80", "featured": True},
            {"name": "Onyx Aurora", "category": "marble", "origin": "Iran", "finish": "Backlit",
             "description": "Translucent onyx — designed for backlit feature walls.",
             "image_url": "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?w=900&q=80", "featured": False},
            {"name": "Architectural Grid", "category": "tiles", "origin": "Spain", "finish": "Matte",
             "description": "Large-format porcelain in a precision-grid pattern.",
             "image_url": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80", "featured": False},
            {"name": "Atelier Brushed Brass", "category": "sanitary", "origin": "Italy", "finish": "Brushed Brass",
             "description": "Designer faucet collection with hand-finished brass.",
             "image_url": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80", "featured": True},
        ]
        for d in demo:
            d["id"] = str(uuid.uuid4())
            d["created_at"] = now_iso()
        await db.products.insert_many(demo)
        logger.info("Seeded %d demo products", len(demo))


@app.on_event("shutdown")
async def shutdown_db():
    client.close()
