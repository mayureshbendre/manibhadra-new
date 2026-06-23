import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { COMPANY } from "@/lib/api";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-20 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-sm bg-gold-gradient flex items-center justify-center text-black font-display text-2xl">M</span>
            <div>
              <div className="font-display text-xl tracking-wider">MANIBHADRA</div>
              <div className="text-[0.62rem] tracking-[0.3em] text-[var(--text-muted)] uppercase">Stone · LLP</div>
            </div>
          </div>
          <p className="text-[var(--text-muted)] max-w-md leading-relaxed">
            {COMPANY.tagline}. A luxury supplier of granite, marble, onyx, tiles and bespoke sanitary products to architects and discerning homeowners across India.
          </p>
        </div>
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-[0.7rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">Explore</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li><a href="/#products" className="hover:text-[var(--gold-1)]">Collection</a></li>
            <li><a href="/#gallery" className="hover:text-[var(--gold-1)]">Gallery</a></li>
            <li><a href="/#visualizer" className="hover:text-[var(--gold-1)]">Visualizer</a></li>
            <li><a href="/#story" className="hover:text-[var(--gold-1)]">Story</a></li>
            <li><Link to="/contact" className="hover:text-[var(--gold-1)]">Contact</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-[0.7rem] tracking-[0.3em] uppercase text-[var(--gold-2)]">Reach Us</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-3"><Mail className="w-4 h-4 mt-1 text-[var(--gold-1)]" /> {COMPANY.email}</li>
            <li className="flex items-start gap-3"><Phone className="w-4 h-4 mt-1 text-[var(--gold-1)]" /> {COMPANY.phone}</li>
            <li className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-1 text-[var(--gold-1)]" /> {COMPANY.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border-glass)]">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
          <span className="tracking-[0.2em] uppercase">Crafted in stone & light.</span>
        </div>
      </div>
    </footer>
  );
}
