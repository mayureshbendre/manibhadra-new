import { useEffect, useRef, useState } from "react";
import { STATS } from "@/data/content";
import { HOME } from "@/constants/testIds";

function Counter({ to, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          let start = 0; const dur = 2200; const t0 = performance.now();
          const step = (now) => {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(start + (to - start) * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

export default function Stats() {
  return (
    <section data-testid={HOME.stats} className="relative py-28 px-6 lg:px-12 bg-[var(--bg-secondary)] border-y border-[var(--border-glass)] overflow-hidden">
      <div className="absolute inset-0 spotlight pointer-events-none" />
      <div className="max-w-[1500px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-5xl lg:text-7xl text-gold-gradient leading-none">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-4 text-[0.7rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
