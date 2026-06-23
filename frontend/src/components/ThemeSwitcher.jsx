import { Moon, Sun, Leaf, Palette } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useTheme, THEMES } from "@/lib/theme";

const ICONS = { moon: Moon, sun: Sun, leaf: Leaf };

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        data-testid="theme-switcher"
        onClick={() => setOpen((s) => !s)}
        className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border-gold)] hover:bg-[var(--gold-1)]/10 transition-all duration-500 hover:rotate-180"
        aria-label="Switch theme"
      >
        <Palette className="w-4 h-4 text-[var(--gold-1)]" strokeWidth={1.6} />
      </button>
      {open && (
        <div className="absolute right-0 mt-3 w-56 glass glass-gold p-2 z-50 animate-fade-up">
          {THEMES.map((t) => {
            const Icon = ICONS[t.icon];
            const active = theme === t.key;
            return (
              <button
                key={t.key}
                data-testid={`theme-${t.key}`}
                onClick={() => { setTheme(t.key); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-400 ${active ? "bg-gold-gradient text-[var(--selection-fg)]" : "hover:bg-[var(--gold-1)]/10 text-[var(--text-primary)]"}`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-[0.72rem] tracking-[0.2em] uppercase">{t.label}</span>
                {active && <span className="ml-auto text-xs">●</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
