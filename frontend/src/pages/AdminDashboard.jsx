import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LogOut, Trash2, Mail, Phone, Plus, Inbox, Package, BarChart3 } from "lucide-react";
import { api } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";

export default function AdminDashboard() {
  const nav = useNavigate();
  const [tab, setTab] = useState("inquiries");
  const [me, setMe] = useState(null);
  const [stats, setStats] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [products, setProducts] = useState([]);
  const [newP, setNewP] = useState({ name: "", category: "granite", origin: "", finish: "", description: "", image_url: "" });

  useEffect(() => {
    if (!localStorage.getItem("admin_token")) { nav("/admin/login"); return; }
    (async () => {
      try {
        const [m, s, inq, pr] = await Promise.all([
          api.get("/admin/me"), api.get("/admin/stats"), api.get("/admin/inquiries"), api.get("/products"),
        ]);
        setMe(m.data); setStats(s.data); setInquiries(inq.data); setProducts(pr.data);
      } catch { localStorage.removeItem("admin_token"); nav("/admin/login"); }
    })();
  }, [nav]);

  const logout = () => { localStorage.removeItem("admin_token"); nav("/admin/login"); };

  const updateInq = async (id, status) => {
    const { data } = await api.patch(`/admin/inquiries/${id}`, { status });
    setInquiries((s) => s.map((i) => (i.id === id ? data : i)));
    toast.success("Updated");
  };
  const deleteInq = async (id) => {
    await api.delete(`/admin/inquiries/${id}`);
    setInquiries((s) => s.filter((i) => i.id !== id));
    toast.success("Deleted");
  };
  const createProduct = async (e) => {
    e.preventDefault();
    if (!newP.name || !newP.image_url) return toast.error("Name & image required");
    const { data } = await api.post("/admin/products", newP);
    setProducts((s) => [data, ...s]);
    setNewP({ name: "", category: "granite", origin: "", finish: "", description: "", image_url: "" });
    toast.success("Product added");
  };
  const deleteProduct = async (id) => {
    await api.delete(`/admin/products/${id}`);
    setProducts((s) => s.filter((p) => p.id !== id));
  };

  return (
    <div data-testid={ADMIN.dashboard} className="min-h-screen bg-[var(--bg-primary)] grain relative">
      <header className="border-b border-[var(--border-glass)] glass sticky top-0 z-30">
        <div className="max-w-[1500px] mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-sm bg-gold-gradient flex items-center justify-center text-black font-display text-xl">M</span>
            <div>
              <div className="font-display text-base tracking-wider">MANIBHADRA</div>
              <div className="text-[0.6rem] tracking-[0.3em] text-[var(--text-muted)] uppercase">Studio Dashboard</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[var(--text-muted)] hidden sm:block">{me?.email}</span>
            <button data-testid={ADMIN.logout} onClick={logout} className="btn-ghost !py-2 !px-4 !text-[0.7rem]">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1500px] mx-auto px-6 py-10">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {[
            { label: "Total Inquiries", val: stats?.total_inquiries ?? 0, Icon: Inbox },
            { label: "New Inquiries", val: stats?.new_inquiries ?? 0, Icon: BarChart3 },
            { label: "Products Listed", val: stats?.total_products ?? 0, Icon: Package },
          ].map((s) => (
            <div key={s.label} className="glass glass-gold p-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[0.62rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">{s.label}</div>
                  <div className="font-display text-5xl text-gold-gradient mt-3">{s.val}</div>
                </div>
                <s.Icon className="w-6 h-6 text-[var(--gold-1)]" />
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-[var(--border-glass)]">
          {[
            { k: "inquiries", label: "Inquiries", testid: ADMIN.inquiriesTab },
            { k: "products", label: "Products", testid: ADMIN.productsTab },
          ].map((t) => (
            <button key={t.k} data-testid={t.testid} onClick={() => setTab(t.k)} className={`px-6 py-3 text-[0.72rem] tracking-[0.2em] uppercase transition ${tab === t.k ? "text-[var(--gold-1)] border-b-2 border-[var(--gold-1)]" : "text-white/60 hover:text-white"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "inquiries" && (
          <div className="space-y-3">
            {inquiries.length === 0 && (<p className="text-[var(--text-muted)] py-12 text-center">No inquiries yet.</p>)}
            {inquiries.map((i) => (
              <div key={i.id} className="glass p-5 flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xl">{i.name}</span>
                    <span className={`text-[0.62rem] px-2 py-1 tracking-[0.2em] uppercase ${i.status === "new" ? "bg-gold-gradient text-black" : "border border-[var(--border-glass)] text-[var(--text-muted)]"}`}>{i.status}</span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1.5"><Mail className="w-3 h-3" />{i.email}</span>
                    {i.phone && (<span className="inline-flex items-center gap-1.5"><Phone className="w-3 h-3" />{i.phone}</span>)}
                    {i.interest && (<span>· Interest: {i.interest}</span>)}
                  </div>
                  <p className="text-sm text-white/80 mt-3">{i.message}</p>
                </div>
                <div className="flex gap-2">
                  <select value={i.status} onChange={(e) => updateInq(i.id, e.target.value)} className="bg-[var(--bg-secondary)] border border-[var(--border-glass)] px-3 py-2 text-xs">
                    <option value="new">new</option>
                    <option value="contacted">contacted</option>
                    <option value="closed">closed</option>
                  </select>
                  <button onClick={() => deleteInq(i.id)} className="w-9 h-9 flex items-center justify-center border border-[var(--border-glass)] hover:border-red-500 hover:text-red-500 transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "products" && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form data-testid={ADMIN.newProductForm} onSubmit={createProduct} className="glass glass-gold p-6 space-y-3 lg:col-span-1">
              <h3 className="font-display text-2xl mb-3">Add product</h3>
              {[
                { k: "name", ph: "Name *" },
                { k: "image_url", ph: "Image URL *" },
                { k: "origin", ph: "Origin (e.g. Italy)" },
                { k: "finish", ph: "Finish (e.g. Polished)" },
              ].map((f) => (
                <input key={f.k} placeholder={f.ph} value={newP[f.k]} onChange={(e) => setNewP((s) => ({ ...s, [f.k]: e.target.value }))} className="w-full bg-transparent border-b border-[var(--border-glass)] focus:border-[var(--gold-1)] py-2 text-sm outline-none" />
              ))}
              <select value={newP.category} onChange={(e) => setNewP((s) => ({ ...s, category: e.target.value }))} className="w-full bg-[var(--bg-secondary)] border-b border-[var(--border-glass)] py-2 text-sm">
                <option value="granite">Granite</option>
                <option value="marble">Marble & Onyx</option>
                <option value="tiles">Tiles</option>
                <option value="sanitary">Sanitary</option>
              </select>
              <textarea placeholder="Description" value={newP.description} onChange={(e) => setNewP((s) => ({ ...s, description: e.target.value }))} rows={3} className="w-full bg-transparent border-b border-[var(--border-glass)] focus:border-[var(--gold-1)] py-2 text-sm outline-none resize-none" />
              <button type="submit" className="btn-gold w-full !text-xs"><Plus className="w-4 h-4" /> Add</button>
            </form>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {products.length === 0 && (<p className="text-[var(--text-muted)] col-span-2">No products yet.</p>)}
              {products.map((p) => (
                <div key={p.id} className="glass overflow-hidden group">
                  <img src={p.image_url} alt={p.name} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <div className="text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">{p.category}</div>
                    <div className="font-display text-lg mt-1">{p.name}</div>
                    <button onClick={() => deleteProduct(p.id)} className="mt-3 text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
