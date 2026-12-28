"use client";
import { useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import Navigation from "@/components/Navigation";
import BirthdayHero from "@/components/BirthdayHero";
import MemoryGallery from "@/components/MemoryGallery";
import LoveNotes from "@/components/LoveNotes";
import LoveLetter from "@/components/LoveLetter";
import FinalSurprise from "@/components/FinalSurprise";
import MusicPlayer, { type PlayerHandle } from "@/components/MusicPlayer";

export default function Home() {
  const [open, setOpen] = useState(false);
  const player = useRef<PlayerHandle>(null);
  return (
    <MotionConfig reducedMotion="user">
      {!open && <EnvelopeIntro onStart={() => player.current?.play()} onDone={() => setOpen(true)} />}
      {open && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="pb-28">
          <Navigation />
          <BirthdayHero />
          <MemoryGallery />
          <LoveNotes />
          <LoveLetter />
          <FinalSurprise />
        </motion.main>
      )}
      <MusicPlayer ref={player} visible={open} />
    </MotionConfig>
  );
}
