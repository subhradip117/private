"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { data } from "@/data/birthdayData";

export default function EnvelopeIntro({ onStart, onDone }: { onStart: () => void; onDone: () => void }) {
  const [opening, setOpening] = useState(false);
  const open = () => { setOpening(true); onStart(); setTimeout(onDone, 1900); };
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-5 text-center">
      <div>
        <h1 className="font-serif text-4xl font-bold">Hey {data.name}... ❤️</h1>
        <p className="mt-2 font-hand text-2xl">Someone has a little surprise for you.</p>
      </div>
      <div className="relative mt-10 h-48 w-72 [perspective:800px]" aria-hidden>
        <div className="absolute inset-0 bg-[#d9c4ac]" />
        <motion.div animate={opening ? { y: -90 } : {}} transition={{ delay: 0.7, duration: 0.9 }}
          className="paper absolute inset-x-4 top-3 h-40 pt-5 font-hand text-3xl">For you ❤️</motion.div>
        <div className="absolute inset-0 z-20 bg-beige [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
        <motion.div animate={opening ? { rotateX: 180, zIndex: 0 } : { zIndex: 30 }} transition={{ duration: 0.7 }}
          className="absolute inset-x-0 top-0 h-28 origin-top bg-pink [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        <motion.div animate={{ opacity: opening ? 0 : 1 }}
          className="absolute left-1/2 top-20 z-40 -ml-7 flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#8e4a4a] bg-[#a65a5a] font-serif text-2xl text-ivory shadow-lg">
          {data.name[0]}
        </motion.div>
      </div>
      <button className="btn" onClick={open} disabled={opening}>Open Your Surprise</button>
    </div>
  );
}
