import { useState, useRef } from "react";
import { VISUALIZER_PAIRS } from "@/data/content";
import { HOME } from "@/constants/testIds";
import { useThemeCopy, renderTitle } from "@/data/themeContent";
import { useTheme } from "@/lib/theme";
import RevealText from "@/components/RevealText";

export default function StoneVisualizer() {
  const [pairIdx, setPairIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);
  const c = useThemeCopy();
  const { theme } = useTheme();

  const onDown = () => { dragging.current = true; };
  const onUp = () => { dragging.current = false; };
  const onMove = (e) => {
    if (!dragging.current || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    setPos(Math.max(2, Math.min(98, (x / r.width) * 100)));
  };

  const pair = VISUALIZER_PAIRS[pairIdx];

  return (
    <section id="visualizer" data-testid={HOME.visualizer} className="relative py-32 px-6 lg:px-12 bg-[var(--bg-secondary)] overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="gold-divider" />
            <span className="text-[0.7rem] tracking-[0.4em] uppercase text-[var(--gold-2)]">{c.visualizerKicker}</span>
            <div className="gold-divider" />
          </div>
          <RevealText key={`vz-${theme}`} as="h2" className="font-display text-5xl lg:text-6xl leading-[1.05]">
            {renderTitle(c.visualizerTitle)}
          </RevealText>
          <p className="text-[var(--text-muted)] mt-6">{c.visualizerSub}</p>
        </div>

        <div
          ref={ref}
          onMouseMove={onMove}
          onMouseUp={onUp}
          onMouseLeave={onUp}
          onTouchMove={onMove}
          onTouchEnd={onUp}
          className="relative mx-auto max-w-5xl aspect-[16/10] overflow-hidden border border-[var(--border-gold)] select-none"
        >
          <img src={pair.left.img} alt={pair.left.name} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img src={pair.right.img} alt={pair.right.name} className="absolute inset-0 h-full object-cover" style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }} />
          </div>
          <div className="absolute top-6 left-6 px-4 py-2 glass text-xs tracking-[0.2em] uppercase text-[var(--gold-2)]">{pair.right.name}</div>
          <div className="absolute top-6 right-6 px-4 py-2 glass text-xs tracking-[0.2em] uppercase text-[var(--gold-2)]">{pair.left.name}</div>
          <div
            onMouseDown={onDown}
            onTouchStart={onDown}
            className="absolute top-0 bottom-0 w-px bg-[var(--gold-1)] cursor-ew-resize"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center text-black text-xs font-bold shadow-[0_0_30px_rgba(212,175,55,0.6)]">
              ⇄
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {VISUALIZER_PAIRS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => { setPairIdx(i); setPos(50); }}
              className={`px-5 py-2 text-[0.7rem] tracking-[0.2em] uppercase transition border ${i === pairIdx ? "bg-gold-gradient text-black border-transparent" : "border-[var(--border-glass)] text-white/70 hover:border-[var(--gold-1)]"}`}
            >
              Pair {i + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
