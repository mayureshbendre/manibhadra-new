import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Inquiry from "@/sections/Inquiry";
import { COMPANY } from "@/lib/api";

export default function Contact() {
  return (
    <>
      <Navbar />
      <section className="pt-40 pb-20 px-6 lg:px-12 bg-[var(--bg-primary)]">
        <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-divider" />
              <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">Contact</span>
            </div>
            <h1 className="font-display text-6xl lg:text-7xl leading-[1]">
              Visit our <em className="not-italic text-gold-gradient">atelier</em>.
            </h1>
            <p className="text-[var(--text-muted)] mt-8 max-w-md leading-relaxed">
              Walk through 10,000+ slabs in our climate-controlled showroom. Schedule a private viewing with our luxury stone consultant.
            </p>
            <div className="mt-12 space-y-5">
              {[
                { Icon: MapPin, label: "Showroom", val: COMPANY.address },
                { Icon: Mail, label: "Email", val: COMPANY.email },
                { Icon: Phone, label: "Phone", val: COMPANY.phone },
                { Icon: Clock, label: "Open", val: "Mon–Sat · 10:00 to 19:00" },
              ].map((c) => (
                <div key={c.label} className="glass glass-gold p-5 flex items-start gap-4">
                  <c.Icon className="w-5 h-5 text-[var(--gold-1)] mt-1" />
                  <div>
                    <div className="text-[0.65rem] tracking-[0.3em] uppercase text-[var(--text-muted)]">{c.label}</div>
                    <div className="text-white mt-1">{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.1 }} className="aspect-square lg:aspect-[4/5] glass glass-gold overflow-hidden">
            <iframe
              title="Manibhadra Map"
              src="https://www.google.com/maps?q=mumbai+granite+market&output=embed"
              className="w-full h-full"
              loading="lazy"
              style={{ filter: "invert(0.92) hue-rotate(180deg) saturate(0.7)" }}
            />
          </motion.div>
        </div>
      </section>
      <Inquiry />
      <Footer />
    </>
  );
}
