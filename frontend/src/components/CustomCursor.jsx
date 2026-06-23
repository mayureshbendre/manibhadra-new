import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current.x = e.clientX; pos.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`;
        ringRef.current.style.top = `${ring.current.y}px`;
      }
      requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    const f = requestAnimationFrame(tick);
    const onEnter = () => { if (ringRef.current) ringRef.current.style.transform = "translate(-50%,-50%) scale(1.6)"; };
    const onLeave = () => { if (ringRef.current) ringRef.current.style.transform = "translate(-50%,-50%) scale(1)"; };
    document.querySelectorAll("a,button,[data-magnetic]").forEach((el) => {
      el.addEventListener("mouseenter", onEnter); el.addEventListener("mouseleave", onLeave);
    });
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(f); };
  }, []);

  return (
    <>
      <div ref={dotRef} className="lux-cursor" />
      <div ref={ringRef} className="lux-cursor-ring" />
    </>
  );
}
