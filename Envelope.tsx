import { useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

interface Props {
  text: string;
  button: string;
  onTap?: () => void;      // dərhal çağırılır (musiqi üçün istifadəçi jesti)
  onOpened?: () => void;   // animasiyadan sonra
  letter?: React.ReactNode;
}

export const goldBurst = (o: confetti.Options = {}) =>
  confetti({ particleCount: 90, spread: 80, startVelocity: 38, ticks: 200, disableForReducedMotion: true,
    colors: ["#f7e7ce", "#e6c46a", "#d4af37", "#b8892b"], ...o });

export default function Envelope({ text, button, onTap, onOpened, letter }: Props) {
  const [open, setOpen] = useState(false);
  const busy = useRef(false);
  const go = () => {
    if (busy.current) return;
    busy.current = true;
    onTap?.();
    setOpen(true);
    goldBurst({ origin: { y: 0.55 } });
    if (onOpened) window.setTimeout(onOpened, 1700);
  };
  return (
    <div className="env-wrap">
      <div className="env">
        <div className="env-back" />
        <motion.div className="env-paper" animate={{ y: open ? -90 : 0 }} transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}>
          <span>❤</span>
        </motion.div>
        <div className="env-front" />
        <motion.div className="env-flap" style={{ transformOrigin: "top", zIndex: 3 }}
          animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 3 }} transition={{ duration: 0.8 }} />
        <div className="seal" style={{ opacity: open ? 0 : 1 }}>❤</div>
      </div>
      <p className="lead">{text}</p>
      {!open && <button className="btn" onClick={go}>{button}</button>}
      {open && letter}
    </div>
  );
}
