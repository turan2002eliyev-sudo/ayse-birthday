import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Particles from "./components/Particles";
import MusicPlayer from "./components/MusicPlayer";
import QrTool from "./components/QrTool";
import { useAudio } from "./components/useAudio";
import { birthdayConfig as c } from "./config/birthdayConfig";
import Intro from "./sections/Intro";
import Reveal from "./sections/Reveal";
import MemoryGallery from "./sections/MemoryGallery";
import CakeSection from "./sections/CakeSection";
import Letter from "./sections/Letter";
import Final from "./sections/Final";

type Stage = "intro" | "reveal" | "gallery" | "cake" | "letter" | "final";

export default function App() {
  const [stage, setStage] = useState<Stage>("intro");
  const audio = useAudio(c.music.src);
  const go = useCallback((s: Stage) => { setStage(s); window.scrollTo(0, 0); }, []);
  const restart = () => { audio.pause(); audio.seek(0); go("intro"); };

  if (window.location.hash === "#qr") return <QrTool />;

  return (
    <MotionConfig reducedMotion="user">
      <Particles />
      {stage !== "intro" && <MusicPlayer audio={audio} />}
      <AnimatePresence mode="wait">
        <motion.main key={stage} initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
          {stage === "intro" && <Intro onTap={() => { void audio.play(); }} onOpened={() => go("reveal")} />}
          {stage === "reveal" && <Reveal onNext={() => go("gallery")} />}
          {stage === "gallery" && <MemoryGallery onNext={() => go("cake")} />}
          {stage === "cake" && <CakeSection onNext={() => go("letter")} />}
          {stage === "letter" && <Letter onNext={() => go("final")} />}
          {stage === "final" && <Final onRestart={restart} />}
        </motion.main>
      </AnimatePresence>
    </MotionConfig>
  );
}
