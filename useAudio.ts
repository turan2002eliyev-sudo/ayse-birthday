import { useCallback, useEffect, useRef, useState } from "react";

export function useAudio(src: string) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const a = new Audio();
    a.preload = "metadata";
    a.loop = true;
    a.src = src;
    a.onerror = () => { setMissing(true); setPlaying(false); };
    a.ontimeupdate = () => setTime(a.currentTime);
    a.onloadedmetadata = () => setDuration(isFinite(a.duration) ? a.duration : 0);
    a.onplay = () => setPlaying(true);
    a.onpause = () => setPlaying(false);
    ref.current = a;
    return () => { a.pause(); a.removeAttribute("src"); a.load(); };
  }, [src]);

  const play = useCallback(async () => {
    try { await ref.current?.play(); } catch { setMissing(true); }
  }, []);
  const pause = useCallback(() => ref.current?.pause(), []);
  const toggle = useCallback(() => (ref.current?.paused ? play() : pause()), [play, pause]);
  const toggleMute = useCallback(() => {
    if (!ref.current) return;
    ref.current.muted = !ref.current.muted;
    setMuted(ref.current.muted);
  }, []);
  const seek = useCallback((t: number) => { if (ref.current) ref.current.currentTime = t; }, []);

  return { playing, time, duration, muted, missing, play, pause, toggle, toggleMute, seek };
}
export type AudioApi = ReturnType<typeof useAudio>;
