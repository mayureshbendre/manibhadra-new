import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";
import { HOME } from "@/constants/testIds";
import { useThemeCopy, renderTitle } from "@/data/themeContent";
import { useTheme } from "@/lib/theme";
import RevealText from "@/components/RevealText";

export default function Testimonials() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];
  const c = useThemeCopy();
  const { theme } = useTheme();
  return (
    <section data-testid={HOME.testimonials} className="relative py-32 bg-[var(--bg-primary)] overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="gold-divider" />
            <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">{c.testKicker}</span>
            <div className="gold-divider" />
          </div>
          <RevealText key={`tes-${theme}`} as="h2" className="font-display text-5xl lg:text-6xl leading-[1.05]">
            {renderTitle(c.testTitle)}
          </RevealText>
        </div>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-6 marquee-track w-max">
          {items.map((t, i) => (
            <div key={`${t.name}-${i}`} className="w-[440px] glass glass-gold p-8 flex-shrink-0">
              <Quote className="w-7 h-7 text-[var(--gold-1)]" />
              <p className="mt-5 text-white/85 leading-relaxed text-[0.95rem] font-display italic">"{t.quote}"</p>
              <div className="mt-6 pt-5 border-t border-[var(--border-glass)]">
                <div className="text-sm font-medium text-white">{t.name}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1 tracking-wider">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
