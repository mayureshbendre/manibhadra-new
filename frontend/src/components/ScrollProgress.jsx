import { useEffect, useState } from "react";
import { FLOAT } from "@/constants/testIds";

export default function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setP(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[100] bg-transparent">
      <div
        data-testid={FLOAT.progress}
        style={{ width: `${p}%`, background: "var(--gold-gradient)" }}
        className="h-full transition-[width] duration-150 ease-out"
      />
    </div>
  );
}
