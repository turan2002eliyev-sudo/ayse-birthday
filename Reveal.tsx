import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { birthdayConfig as c } from "../config/birthdayConfig";

export default function Reveal({ onNext }: { onNext: () => void }) {
  return (
    <section className="screen">
      <div className="glow" aria-hidden="true" />
      <motion.h1 className="name" initial={{ opacity: 0, letterSpacing: "0.6em", filter: "blur(14px)" }}
        animate={{ opacity: 1, letterSpacing: "0.12em", filter: "blur(0px)" }} transition={{ duration: 2.2, ease: "easeOut" }}>
        {c.name}
      </motion.h1>
      <div className="msg">
        {c.reveal.lines.map((l, i) => (
          <motion.p key={l} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 + i * 0.9, duration: 1 }}>{l}</motion.p>
        ))}
      </div>
      <motion.button className="btn" onClick={onNext} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.8 }}>
        {c.reveal.next} <ArrowRight size={16} />
      </motion.button>
    </section>
  );
}
