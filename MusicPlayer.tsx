import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { birthdayConfig as c } from "../config/birthdayConfig";
import type { AudioApi } from "./useAudio";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function MusicPlayer({ audio }: { audio: AudioApi }) {
  const { playing, time, duration, muted, missing } = audio;
  return (
    <aside className="player" aria-label="Musiqi pleyeri">
      <button className="icon-btn" onClick={audio.toggle} disabled={missing} aria-label={playing ? c.ui.pause : c.ui.play}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <div className="player-mid">
        <span className="player-title">{missing ? c.ui.musicMissing : c.music.title}</span>
        <input
          type="range" min={0} max={duration || 1} step={0.1} value={time}
          disabled={missing || !duration}
          onChange={(e) => audio.seek(Number(e.target.value))}
          aria-label="Musiqi irəliləyişi"
        />
        <span className="player-time">{fmt(time)} / {fmt(duration)}</span>
      </div>
      <div className={`bars ${playing ? "on" : ""}`} aria-hidden="true"><i /><i /><i /><i /></div>
      <button className="icon-btn" onClick={audio.toggleMute} disabled={missing} aria-label={muted ? c.ui.unmute : c.ui.mute}>
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </aside>
  );
}
