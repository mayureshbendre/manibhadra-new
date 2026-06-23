import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import { toast } from "sonner";
import { api, WHATSAPP_NUMBER, COMPANY } from "@/lib/api";
import { HOME } from "@/constants/testIds";
import { useThemeCopy, renderTitle } from "@/data/themeContent";
import { useTheme } from "@/lib/theme";
import RevealText from "@/components/RevealText";

const INTERESTS = ["Granite", "Marble & Onyx", "Tiles", "Sanitary", "Multi-category"];

export default function Inquiry() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "Granite", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const c = useThemeCopy();
  const { theme } = useTheme();

  const onChange = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/inquiries", form);
      setDone(true);
      toast.success("Inquiry received. Our consultant will reach you shortly.");
      setForm({ name: "", email: "", phone: "", interest: "Granite", message: "" });
      setTimeout(() => setDone(false), 4000);
    } catch (err) {
      toast.error("Could not submit. Please try WhatsApp or email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="inquiry" data-testid={HOME.inquiry} className="relative py-32 px-6 lg:px-12 bg-[var(--bg-secondary)]">
      <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-16 items-start">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="gold-divider" />
            <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">{c.inquiryKicker}</span>
          </div>
          <RevealText key={`inq-${theme}`} as="h2" className="font-display text-5xl lg:text-7xl leading-[0.98]">
            {renderTitle(c.inquiryTitle)}
          </RevealText>
          <p className="text-[var(--text-muted)] mt-8 leading-relaxed max-w-md">
            {c.inquirySub}
          </p>
          <div className="mt-12 space-y-4">
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="block glass glass-gold p-5 hover:bg-white/[0.04] transition group">
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">WhatsApp Direct</div>
              <div className="font-display text-2xl mt-1 group-hover:text-[var(--gold-1)] transition">+91 90406 78380</div>
            </a>
            <a href={`mailto:${COMPANY.email}`} className="block glass glass-gold p-5 hover:bg-white/[0.04] transition group">
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">Email Studio</div>
              <div className="font-display text-2xl mt-1 group-hover:text-[var(--gold-1)] transition">{COMPANY.email}</div>
            </a>
          </div>
        </motion.div>

        <motion.form
          data-testid={HOME.inquiryForm}
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15 }}
          className="glass glass-gold p-8 lg:p-12 space-y-6"
        >
          {[
            { k: "name", label: "Your Name", type: "text" },
            { k: "email", label: "Email Address", type: "email" },
            { k: "phone", label: "Phone (optional)", type: "tel" },
          ].map((f) => (
            <div key={f.k}>
              <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">{f.label}</label>
              <input
                data-testid={`inquiry-${f.k}`}
                type={f.type}
                value={form[f.k]}
                onChange={onChange(f.k)}
                className="mt-2 w-full bg-transparent border-b border-[var(--border-glass)] focus:border-[var(--gold-1)] py-3 outline-none text-white placeholder-white/30 transition"
                placeholder={f.label}
              />
            </div>
          ))}
          <div>
            <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">Interest</label>
            <select
              data-testid="inquiry-interest"
              value={form.interest}
              onChange={onChange("interest")}
              className="mt-2 w-full bg-[var(--bg-secondary)] border-b border-[var(--border-glass)] focus:border-[var(--gold-1)] py-3 outline-none text-white"
            >
              {INTERESTS.map((i) => (<option key={i} value={i}>{i}</option>))}
            </select>
          </div>
          <div>
            <label className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">Project Brief</label>
            <textarea
              data-testid="inquiry-message"
              value={form.message}
              onChange={onChange("message")}
              rows={4}
              className="mt-2 w-full bg-transparent border-b border-[var(--border-glass)] focus:border-[var(--gold-1)] py-3 outline-none text-white resize-none transition"
              placeholder="Tell us about your project..."
            />
          </div>
          <button data-testid={HOME.inquirySubmit} type="submit" disabled={loading || done} className="btn-gold w-full mt-4 disabled:opacity-60">
            {done ? (<><Check className="w-4 h-4" /> Submitted</>) : loading ? "Sending..." : (<>Send Inquiry <Send className="w-4 h-4" /></>)}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
