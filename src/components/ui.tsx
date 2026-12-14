import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Flower2, Sparkle } from "lucide-react";

export const kap = "mx-auto max-w-5xl px-5";
export const buton = "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5";

export function Belir({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>{children}</motion.div>
  );
}

export function Baslik({ no, children }: { no: string; children: ReactNode }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-semibold text-gul">{no}</p>
      <h2 className="font-baslik text-4xl sm:text-5xl">{children}</h2>
    </div>
  );
}

export function Sus({ className, yildiz = false }: { className: string; yildiz?: boolean }) {
  const I = yildiz ? Sparkle : Flower2;
  return <I aria-hidden className={`suzul pointer-events-none absolute text-vurgu ${className}`} />;
}
