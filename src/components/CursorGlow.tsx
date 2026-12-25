import { useEffect, useRef } from "react";

// Fare kullanan cihazlarda imlecin çevresindeki hafif pembe ışık
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const tasi = (e: PointerEvent) => {
      const el = ref.current!;
      el.style.opacity = "1";
      el.style.transform = `translate(${e.clientX - 144}px, ${e.clientY - 144}px)`;
    };
    addEventListener("pointermove", tasi);
    return () => removeEventListener("pointermove", tasi);
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 h-72 w-72 rounded-full opacity-0"
    style={{ background: "radial-gradient(circle, rgb(213 139 168 / 0.2), transparent 70%)" }} />;
}
