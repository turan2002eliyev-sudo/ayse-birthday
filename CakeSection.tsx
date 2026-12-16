import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { birthdayConfig as c } from "../config/birthdayConfig";
import { goldBurst } from "../components/Envelope";

export default function CakeSection({ onNext }: { onNext: () => void }) {
  const total = c.cake.candles;
  const [out, setOut] = useState<boolean[]>(() => Array(total).fill(false));
  const done = out.every(Boolean);

  const blow = (i: number) => {
    if (out[i]) return;
    const next = out.map((v, k) => (k === i ? true : v));
    setOut(next);
    if (next.every(Boolean)) {
      goldBurst({ particleCount: 160, spread: 120, origin: { y: 0.6 } });
      window.setTimeout(() => confetti({ particleCount: 90, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors: ["#f7e7ce", "#d4af37"], disableForReducedMotion: true }), 300);
      window.setTimeout(() => confetti({ particleCount: 90, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors: ["#f7e7ce", "#d4af37"], disableForReducedMotion: true }), 300);
    }
  };
  const nextLit = () => { const i = out.findIndex((v) => !v); if (i >= 0) blow(i); };

  return (
    <section className="screen">
      <AnimatePresence>{done && <motion.div className="flash" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.25] }} transition={{ duration: 1.6 }} aria-hidden="true" />}</AnimatePresence>
      <h2 className="title">{c.cake.title}</h2>
      <div className="cake" onClick={nextLit}>
        <div className="candles">
          {out.map((o, i) => (
            <button key={i} className={`candle ${o ? "out" : ""}`} aria-label={`Şam ${i + 1}`} aria-pressed={o}
              onClick={(e) => { e.stopPropagation(); blow(i); }}>
              <span className="flame" /><span className="smoke" /><span className="wax" />
            </button>
          ))}
        </div>
        <div className="layer l3" /><div className="layer l2" /><div className="layer l1" /><div className="plate" />
      </div>
      <div className="slot" aria-live="polite">
        {!done ? <p className="hint">{c.cake.hint}</p> : (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <p className="wish">{c.cake.wish}</p>
            <div className="row">
              <button className="btn ghost" onClick={() => setOut(Array(total).fill(false))}><RotateCcw size={16} /> {c.cake.again}</button>
              <button className="btn" onClick={onNext}>{c.cake.next} <ArrowRight size={16} /></button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
