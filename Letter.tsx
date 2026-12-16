import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Envelope from "../components/Envelope";
import { birthdayConfig as c } from "../config/birthdayConfig";

export default function Letter({ onNext }: { onNext: () => void }) {
  const letter = (
    <motion.article className="letter" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1.1 }}>
      {c.letter.paragraphs.map((p, i) => <p key={i} className={i === 0 ? "first" : ""}>{p}</p>)}
      <button className="btn" onClick={onNext}>{c.letter.next} <ArrowRight size={16} /></button>
    </motion.article>
  );
  return (
    <section className="screen top">
      <Envelope text={c.letter.before} button={c.letter.open} letter={letter} />
    </section>
  );
}
