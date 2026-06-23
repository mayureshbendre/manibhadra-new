# Manibhadra Stone LLP — PRD

## Original Problem Statement
Build an ultra-luxury, award-winning interactive website for Manibhadra Stone LLP (premium granite, marble, onyx, tiles, sanitary supplier). Tagline: "Building Trust in Stone". Apple meets luxury architecture. Cinematic motion, glassmorphism, gold-on-black palette, immersive sections, high-conversion lead capture, and a SaaS-style admin dashboard.

## Brand
- Name: Manibhadra Stone LLP
- Email: sales@manibhadrastone.com
- Tagline: Building Trust in Stone
- Palette: #050505 / #111111 / Gold gradient #D4AF37 → #F5E7A3 → #B8860B / #FFFFFF / #B0B0B0

## User Choices
- Auth: JWT email/password (single seeded admin)
- Inquiries: stored in MongoDB (email notifications deferred)
- WhatsApp: `wa.me` link (placeholder +91 9999999999)
- Images: curated Unsplash; admin can later upload via object storage
- No catalogue download

## Architecture
- Backend: FastAPI + Motor (Mongo) + python-jose + passlib bcrypt
- Frontend: React 19 + Tailwind + framer-motion + lucide-react + sonner + shadcn UI
- Auth: JWT in localStorage; protected routes via `get_current_admin` dep

## Implemented (v1, 2026-06-23)
- Backend: /api/admin/login, /api/admin/me, /api/inquiries (public POST), /api/admin/inquiries (CRUD), /api/products + /api/admin/products (CRUD), /api/admin/stats — all tested 100%
- Frontend Home: Hero (cursor spotlight, parallax, gold particles), Product Showcase (3D tilt cards), Why-Choose-Us bento, Gallery (Pinterest masonry + filters + modal), Stone Visualizer (drag compare), Company Story timeline, Animated Stats counters, Testimonial marquee, Inquiry form, Footer
- Frontend Contact: Split-screen with embedded map + reuse Inquiry section
- Admin: /admin/login, /admin (stats cards + Inquiries tab w/ status update + delete + Products tab w/ create + delete)
- Floating: WhatsApp button, scroll progress bar, back-to-top, custom luxury cursor
- Admin auto-seeded: admin@manibhadrastone.com / Manibhadra@2026

## Backlog / Next Phase
- P1: Resend/SendGrid email notification on new inquiry (waiting on API key)
- P1: Real WhatsApp number (waiting on user)
- P1: Object-storage image upload in admin product form
- P2: Blog management section
- P2: SEO settings panel
- P2: Real catalogue PDF + download tracking
- P2: Lead analytics charts (recharts) in admin dashboard
- P3: Multi-admin support + role-based access
