import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV } from "@/constants/testIds";
import { useThemeCopy } from "@/data/themeContent";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const LINKS = [
  { k: "collection", label: "Collection", href: "/#products" },
  { k: "gallery", label: "Gallery", href: "/#gallery" },
  { k: "visualizer", label: "Visualizer", href: "/#visualizer" },
  { k: "story", label: "Story", href: "/#story" },
  { k: "contact", label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const c = useThemeCopy();
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 200 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid={NAV.root}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${hidden ? "-translate-y-full" : "translate-y-0"} ${scrolled ? "glass border-b border-[var(--border-glass)]" : ""}`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
        <Link data-testid={NAV.logo} to="/" className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-sm bg-gold-gradient flex items-center justify-center text-black font-display text-xl font-semibold">M</span>
          <div className="leading-tight">
            <div className="font-display text-[1.05rem] tracking-wider text-[var(--text-primary)]">MANIBHADRA</div>
            <div className="text-[0.62rem] tracking-[0.3em] text-[var(--text-muted)] uppercase transition-opacity duration-700">{c.tagline}</div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.k}
              data-testid={NAV.link(l.k)}
              href={l.href}
              className="relative text-[0.78rem] tracking-[0.18em] uppercase text-white/80 hover:text-[var(--gold-2)] transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-2 after:h-px after:w-0 hover:after:w-full after:bg-[var(--gold-1)] after:transition-all after:duration-500"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <ThemeSwitcher />
          <a data-testid={NAV.cta} href="/#inquiry" className="btn-gold">Request Quote</a>
        </div>

        <div className="lg:hidden flex items-center gap-3">
          <ThemeSwitcher />
          <button data-testid={NAV.menuToggle} onClick={() => setOpen((s) => !s)} className="text-white">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-[var(--border-glass)] px-6 py-6 flex flex-col gap-5">
          {LINKS.map((l) => (
            <a key={l.k} href={l.href} onClick={() => setOpen(false)} className="text-sm tracking-[0.18em] uppercase text-white/80">
              {l.label}
            </a>
          ))}
          <a href="/#inquiry" onClick={() => setOpen(false)} className="btn-gold">Request Quote</a>
        </div>
      )}
    </nav>
  );
}
