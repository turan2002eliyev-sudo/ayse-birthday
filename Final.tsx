import { useMemo } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { birthdayConfig as c } from "../config/birthdayConfig";

export default function Final({ onRestart }: { onRestart: () => void }) {
  const hearts = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    left: Math.random() * 100, delay: Math.random() * 8, dur: 8 + Math.random() * 6, size: 12 + Math.random() * 18, key: i,
  })), []);
  return (
    <section className="screen">
      <div className="hearts" aria-hidden="true">
        {hearts.map((h) => <span key={h.key} style={{ left: `${h.left}%`, animationDelay: `${h.delay}s`, animationDuration: `${h.dur}s`, fontSize: h.size }}>❤</span>)}
      </div>
      <div className="glow" aria-hidden="true" />
      <motion.h1 className="name" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6 }}>{c.name} ❤️</motion.h1>
      <div className="msg">{c.final.lines.map((l) => <p key={l}>{l}</p>)}</div>
      <button className="btn" onClick={onRestart}><RotateCcw size={16} /> {c.final.restart}</button>
    </section>
  );
}
