import { motion } from "framer-motion";
import { Award, Globe2, Boxes, Truck, Headphones, Handshake } from "lucide-react";
import { WHY } from "@/data/content";
import { HOME } from "@/constants/testIds";
import { useThemeCopy, renderTitle } from "@/data/themeContent";
import { useTheme } from "@/lib/theme";
import RevealText from "@/components/RevealText";

const ICONS = [Award, Globe2, Boxes, Truck, Headphones, Handshake];

export default function WhyChooseUs() {
  const c = useThemeCopy();
  const { theme } = useTheme();
  return (
    <section id="why" data-testid={HOME.whyChooseUs} className="relative py-32 px-6 lg:px-12 bg-[var(--bg-secondary)] overflow-hidden">
      <div className="absolute inset-0 spotlight pointer-events-none" />
      <div className="max-w-[1500px] mx-auto relative">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="gold-divider" />
            <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">{c.whyKicker}</span>
            <div className="gold-divider" />
          </div>
          <RevealText key={`why-${theme}`} as="h2" className="font-display text-5xl lg:text-6xl leading-[1.05]">
            {renderTitle(c.whyTitle)}
          </RevealText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 grid-flow-dense gap-4 lg:gap-5">
          {WHY.map((item, i) => {
            const Icon = ICONS[i] || Award;
            const span = i === 0 ? "lg:col-span-2 lg:row-span-2" : i === 1 ? "lg:col-span-2" : "";
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className={`relative glass glass-gold p-8 lg:p-10 group hover:bg-white/[0.03] transition-all duration-500 ${span}`}
              >
                <div className="absolute -inset-px bg-gradient-to-br from-[var(--gold-1)]/0 to-[var(--gold-1)]/0 group-hover:from-[var(--gold-1)]/15 group-hover:to-transparent transition-all duration-700 pointer-events-none" />
                <div className="relative">
                  <div className="w-12 h-12 mb-6 flex items-center justify-center bg-gold-gradient text-black float-y" style={{ animationDelay: `${i * 0.5}s` }}>
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className={`font-display ${i === 0 ? "text-3xl lg:text-4xl" : "text-2xl"} mb-3`}>{item.title}</h3>
                  <p className="text-[var(--text-muted)] leading-relaxed text-sm">{item.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
