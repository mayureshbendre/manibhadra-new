import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { HOME } from "@/constants/testIds";
import { HERO_VIDEO_POSTER } from "@/data/content";
import RevealText from "@/components/RevealText";
import Magnetic from "@/components/Magnetic";

export default function Hero() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const yImg = useTransform(scrollY, [0, 800], [0, 200]);
  const yText = useTransform(scrollY, [0, 800], [0, -80]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 800], [1.1, 1.25]);

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      ref.current.style.setProperty("--mx", `${x}%`);
      ref.current.style.setProperty("--my", `${y}%`);
    };
    const el = ref.current;
    el?.addEventListener("mousemove", onMove);
    return () => el?.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section data-testid={HOME.hero} ref={ref} className="relative min-h-screen w-full overflow-hidden grain spotlight">
      <motion.div className="absolute inset-0" style={{ y: yImg, scale }}>
        <img src={HERO_VIDEO_POSTER} alt="Luxury granite quarry" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[var(--bg-primary)]" />
      </motion.div>

      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={`particle-${i}`}
            className="absolute rounded-full bg-[var(--gold-2)]/40 blur-sm float-y"
            style={{
              width: 3 + Math.random() * 5,
              height: 3 + Math.random() * 5,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      <motion.div style={{ y: yText, opacity }} className="relative z-10 flex flex-col items-start justify-center min-h-screen max-w-[1500px] mx-auto px-6 lg:px-12 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="gold-divider" />
          <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)] flex items-center gap-2">
            <Sparkles className="w-3 h-3" /> Luxury Stone Atelier · Est. 2008
          </span>
        </motion.div>

        <RevealText as="h1" className="font-display text-5xl sm:text-7xl lg:text-[8.2rem] leading-[0.95] tracking-tight max-w-5xl">
          {["Building ", <em key="trust">trust</em>, " in ", <em key="stone">stone.</em>]}
        </RevealText>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-10 text-lg lg:text-xl text-[var(--text-muted)] max-w-xl leading-relaxed"
        >
          Premium Granite, Marble, Onyx, Tiles & luxury surface solutions —
          curated for India's most discerning architects, designers & homes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.75 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <Magnetic><a data-testid={HOME.heroPrimaryCta} href="#products" className="btn-gold">Explore Collection</a></Magnetic>
          <Magnetic><a data-testid={HOME.heroSecondaryCta} href="#inquiry" className="btn-ghost">Request Quote</a></Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)]"
        >
          <span className="text-[0.62rem] tracking-[0.4em] uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
}
