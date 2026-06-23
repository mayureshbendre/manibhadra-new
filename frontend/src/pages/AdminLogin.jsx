import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { api } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";

export default function AdminLogin() {
  const [email, setEmail] = useState("admin@manibhadrastone.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/admin/login", { email, password });
      localStorage.setItem("admin_token", data.access_token);
      toast.success("Welcome back");
      nav("/admin");
    } catch {
      toast.error("Invalid email or password");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--bg-primary)] grain relative overflow-hidden">
      <div className="absolute inset-0 spotlight pointer-events-none" />
      <form onSubmit={submit} className="relative w-full max-w-md glass glass-gold p-10 space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-sm bg-gold-gradient flex items-center justify-center text-black font-display text-xl">M</span>
          <div>
            <div className="font-display text-lg tracking-wider">MANIBHADRA</div>
            <div className="text-[0.62rem] tracking-[0.3em] text-[var(--text-muted)] uppercase">Admin Portal</div>
          </div>
        </div>
        <h1 className="font-display text-4xl">Studio access</h1>
        <div>
          <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">Email</label>
          <input data-testid={ADMIN.loginEmail} type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full bg-transparent border-b border-[var(--border-glass)] focus:border-[var(--gold-1)] py-3 outline-none text-white" />
        </div>
        <div>
          <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">Password</label>
          <input data-testid={ADMIN.loginPassword} type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full bg-transparent border-b border-[var(--border-glass)] focus:border-[var(--gold-1)] py-3 outline-none text-white" />
        </div>
        <button data-testid={ADMIN.loginSubmit} type="submit" disabled={loading} className="btn-gold w-full">
          {loading ? "Signing in..." : (<><Lock className="w-4 h-4" /> Sign In</>)}
        </button>
      </form>
    </div>
  );
}
