import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/content";
import { HOME } from "@/constants/testIds";
import { api } from "@/lib/api";
import { useThemeCopy, renderTitle } from "@/data/themeContent";
import { useTheme } from "@/lib/theme";
import RevealText from "@/components/RevealText";

function Card({ cat, idx, sample }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="tilt-card group relative overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-glass)] aspect-[4/5]"
    >
      <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-95 pointer-events-none" />
      <div className="absolute inset-0 ring-1 ring-transparent group-hover:ring-[var(--gold-1)]/40 transition-all duration-500 pointer-events-none" />
      <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
        <span className="text-[0.62rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">0{idx + 1} / 04</span>
        <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-[var(--gold-1)] transition-all duration-500 group-hover:rotate-45" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
        <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">{cat.subtitle}</span>
        <h3 className="font-display text-3xl lg:text-4xl mt-2 mb-3">{cat.title}</h3>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
          {cat.description}
        </p>
        {sample && (
          <div className="mt-4 flex items-center gap-2 text-[0.62rem] tracking-[0.3em] uppercase text-white/60 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-100">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold-1)]" /> {sample}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ProductShowcase() {
  const [productCounts, setProductCounts] = useState({});
  const [samples, setSamples] = useState({});
  const c = useThemeCopy();
  const { theme } = useTheme();

  useEffect(() => {
    let alive = true;
    api.get("/products").then(({ data }) => {
      if (!alive) return;
      const counts = {}; const sampleByCat = {};
      data.forEach((p) => {
        counts[p.category] = (counts[p.category] || 0) + 1;
        if (p.featured && !sampleByCat[p.category]) sampleByCat[p.category] = p.name;
      });
      data.forEach((p) => { if (!sampleByCat[p.category]) sampleByCat[p.category] = p.name; });
      setProductCounts(counts); setSamples(sampleByCat);
    }).catch(() => {});
    return () => { alive = false; };
  }, []);

  return (
    <section id="products" data-testid={HOME.productShowcase} className="relative py-32 lg:py-40 px-6 lg:px-12 bg-[var(--bg-primary)]">
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-divider" />
              <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">{c.showcaseKicker}</span>
            </div>
            <RevealText key={`sc-${theme}`} as="h2" className="font-display text-5xl lg:text-7xl leading-[1] max-w-3xl">
              {renderTitle(c.showcaseTitle)}
            </RevealText>
          </div>
          <p className="text-[var(--text-muted)] max-w-md leading-relaxed">
            {c.showcaseSub}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CATEGORIES.map((c, i) => (
            <Card
              key={c.key}
              cat={{ ...c, description: productCounts[c.key] ? `${c.description} ${productCounts[c.key]}+ slabs in stock.` : c.description }}
              idx={i}
              sample={samples[c.key]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
