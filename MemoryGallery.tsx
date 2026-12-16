import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { birthdayConfig as c } from "../config/birthdayConfig";

export default function MemoryGallery({ onNext }: { onNext: () => void }) {
  const photos = useMemo(() => [...c.gallery.photos].sort((a, b) => a.order - b.order), []);
  const [idx, setIdx] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [idx, step]);

  return (
    <section className="screen top">
      <h2 className="title">{c.gallery.title}</h2>
      <div className="grid">
        {photos.map((p, i) => (
          <button key={p.src} className="card" onClick={() => setIdx(i)} aria-label={p.caption || `${c.gallery.title} ${i + 1}`}>
            {!loaded[p.src] && <span className="skeleton">{c.ui.loading}</span>}
            <img src={p.src} alt={p.caption || `${c.gallery.title} ${i + 1}`} loading="lazy" decoding="async"
              onLoad={() => setLoaded((s) => ({ ...s, [p.src]: true }))} />
            {p.caption && <span className="cap">{p.caption}</span>}
          </button>
        ))}
      </div>
      <button className="btn" onClick={onNext}>{c.gallery.next} <ArrowRight size={16} /></button>

      <AnimatePresence>
        {idx !== null && (
          <motion.div className="viewer" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIdx(null)}>
            <button className="icon-btn close" onClick={() => setIdx(null)} aria-label={c.ui.close}><X size={20} /></button>
            <button className="icon-btn nav l" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={c.ui.prev}><ChevronLeft size={22} /></button>
            <AnimatePresence mode="wait">
              <motion.figure key={idx} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
                onDragEnd={(_, info) => { if (info.offset.x < -60) step(1); else if (info.offset.x > 60) step(-1); }}
                onClick={(e) => e.stopPropagation()}>
                <img src={photos[idx].src} alt={photos[idx].caption || `${c.gallery.title} ${idx + 1}`} draggable={false} />
                {photos[idx].caption && <figcaption>{photos[idx].caption}</figcaption>}
              </motion.figure>
            </AnimatePresence>
            <button className="icon-btn nav r" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={c.ui.nextPhoto}><ChevronRight size={22} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
