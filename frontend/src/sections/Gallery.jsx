import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { GALLERY } from "@/data/content";
import { HOME } from "@/constants/testIds";
import { useThemeCopy, renderTitle } from "@/data/themeContent";
import { useTheme } from "@/lib/theme";
import RevealText from "@/components/RevealText";

const FILTERS = [
  { k: "all", label: "All" },
  { k: "granite", label: "Granite" },
  { k: "marble", label: "Marble & Onyx" },
  { k: "tiles", label: "Tiles" },
  { k: "sanitary", label: "Sanitary" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const c = useThemeCopy();
  const { theme } = useTheme();
  const items = filter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === filter);

  return (
    <section id="gallery" data-testid={HOME.gallery} className="relative py-32 px-6 lg:px-12 bg-[var(--bg-primary)]">
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-divider" />
              <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">{c.galleryKicker}</span>
            </div>
            <RevealText key={`gal-${theme}`} as="h2" className="font-display text-5xl lg:text-7xl leading-[1]">
              {renderTitle(c.galleryTitle)}
            </RevealText>
          </div>
          <div className="flex flex-wrap gap-2 no-scrollbar overflow-x-auto">
            {FILTERS.map((f) => (
              <button
                key={f.k}
                data-testid={`filter-${f.k}`}
                onClick={() => setFilter(f.k)}
                className={`px-5 py-2.5 text-[0.72rem] tracking-[0.2em] uppercase transition-all border ${filter === f.k ? "bg-gold-gradient text-black border-transparent" : "border-[var(--border-glass)] text-white/70 hover:border-[var(--gold-1)] hover:text-[var(--gold-1)]"}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 [column-fill:_balance]">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.div
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.04 }}
                className="mb-5 break-inside-avoid relative group cursor-pointer overflow-hidden"
                onClick={() => setActive(g)}
                data-magnetic
              >
                <img
                  src={g.src}
                  alt={g.name}
                  style={{ height: g.h }}
                  className="w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute inset-0 ring-1 ring-transparent group-hover:ring-[var(--gold-1)]/40 pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">{g.cat}</span>
                  <h4 className="font-display text-2xl mt-1">{g.name}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <button onClick={() => setActive(null)} className="absolute top-6 right-6 w-12 h-12 rounded-full glass glass-gold flex items-center justify-center text-white">
              <X className="w-5 h-5" />
            </button>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="max-w-5xl w-full">
              <img src={active.src} alt={active.name} className="w-full max-h-[78vh] object-contain" />
              <div className="mt-5 text-center">
                <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">{active.cat}</span>
                <h3 className="font-display text-3xl mt-1">{active.name}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
