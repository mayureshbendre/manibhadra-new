import { motion } from "framer-motion";
import { TIMELINE } from "@/data/content";
import { HOME } from "@/constants/testIds";

export default function CompanyStory() {
  return (
    <section id="story" data-testid={HOME.story} className="relative py-32 px-6 lg:px-12 bg-[var(--bg-primary)] overflow-hidden">
      <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80" alt="Atelier" className="w-full h-[600px] object-cover" />
          <div className="absolute -bottom-8 -right-8 glass glass-gold p-6 max-w-xs hidden lg:block">
            <span className="text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">Since 2008</span>
            <p className="font-display text-2xl mt-2">Three generations of stone craftsmanship.</p>
          </div>
        </motion.div>

        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="gold-divider" />
            <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">Our Story</span>
          </div>
          <h2 className="font-display text-5xl lg:text-6xl leading-[1.05] mb-8">
            From quarry stone <em className="not-italic text-gold-gradient">to luxury surface</em>.
          </h2>
          <p className="text-[var(--text-muted)] leading-relaxed mb-10 max-w-md">
            Manibhadra Stone began with a single yard and a singular promise — that every slab leaving our doors must earn the trust of the architect, the designer, the homeowner.
          </p>

          <div className="space-y-6 relative pl-8">
            <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--gold-1)] via-[var(--gold-3)] to-transparent" />
            {TIMELINE.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-[35px] top-1.5 w-3 h-3 rounded-full bg-gold-gradient ring-4 ring-[var(--bg-primary)]" />
                <div className="text-[0.7rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">{t.year}</div>
                <h4 className="font-display text-2xl mt-1">{t.title}</h4>
                <p className="text-[var(--text-muted)] text-sm mt-1 max-w-sm">{t.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
