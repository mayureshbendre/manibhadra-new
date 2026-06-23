import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { FLOAT } from "@/constants/testIds";
import { WHATSAPP_NUMBER } from "@/lib/api";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed bottom-20 right-6 z-50 flex flex-col gap-3 items-end">
      <a
        data-testid={FLOAT.whatsapp}
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Manibhadra%20Stone%2C%20I'd%20like%20to%20enquire%20about%20your%20premium%20stone%20collection.`}
        target="_blank" rel="noreferrer"
        className="group relative w-14 h-14 rounded-full bg-gold-gradient text-black flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(212,175,55,0.6)] transition-transform hover:scale-110"
        data-magnetic
      >
        <MessageCircle className="w-6 h-6" strokeWidth={1.6} />
        <span className="absolute inset-0 rounded-full ring-1 ring-[var(--gold-1)]/40 animate-ping" />
      </a>
      {show && (
        <button
          data-testid={FLOAT.backToTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 rounded-full glass glass-gold text-white flex items-center justify-center hover:text-[var(--gold-1)] transition"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
