"use client";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, Volume2 } from "lucide-react";
import { data } from "@/data/birthdayData";

export type PlayerHandle = { play: () => void };
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const MusicPlayer = forwardRef<PlayerHandle, { visible: boolean }>(function MusicPlayer({ visible }, ref) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [missing, setMissing] = useState(false);
  const play = () => { audio.current?.play().catch(() => setPlaying(false)); };
  useImperativeHandle(ref, () => ({ play }));
  return (
    <div className={`fixed inset-x-2 bottom-2 z-40 mx-auto max-w-md rounded-2xl bg-brown p-3 text-sm text-ivory shadow-xl ${visible ? "" : "hidden"}`}>
      <audio ref={audio} src={data.song.src} loop preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        onError={() => setMissing(true)} />
      <div className="flex items-center gap-3">
        <button aria-label={playing ? "Pause music" : "Play music"} disabled={missing}
          onClick={() => (playing ? audio.current?.pause() : play())}
          className="rounded-full bg-pink p-2 text-brown disabled:opacity-40">{playing ? <Pause size={18} /> : <Play size={18} />}</button>
        <div className="min-w-0 flex-1">
          <p className="truncate">{data.song.title} · {data.song.artist}</p>
          {missing && <p className="text-xs">Song file not found. Add public{data.song.src}</p>}
        </div>
        <div className="flex h-5 items-end gap-0.5" aria-hidden>
          {[0, 1, 2, 3].map((i) => <motion.i key={i} className="w-1 bg-pink"
            animate={{ height: playing ? [4, 18, 8, 14, 4] : 4 }} transition={{ repeat: Infinity, duration: 0.8 + i * 0.15 }} />)}
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs">
        {fmt(time)}
        <input aria-label="Song progress" type="range" min={0} max={length || 1} value={time} className="min-w-0 flex-1 accent-pink"
          onChange={(e) => { if (audio.current) audio.current.currentTime = +e.target.value; }} />
        {fmt(length)}
        <Volume2 size={14} />
        <input aria-label="Volume" type="range" min={0} max={1} step={0.05} defaultValue={1} className="w-16 accent-pink"
          onChange={(e) => { if (audio.current) audio.current.volume = +e.target.value; }} />
      </div>
    </div>
  );
});
export default MusicPlayer;
