"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Cake, Flower2, Heart } from "lucide-react";
import { data } from "@/data/birthdayData";

const colors = ["#C98282", "#E8B9B7", "#d4a857", "#8fa387"];

// Background watermark photos (files in public/images/)
const watermarks = [
  { src: "/images/bg-left.jpg", tilt: "-rotate-3" },
  { src: "/images/bg-middle.jpg", tilt: "" },
  { src: "/images/bg-right.jpg", tilt: "rotate-3" },
];

export default function BirthdayHero() {
  const [burst, setBurst] = useState(0);
  return (
    <section id="home" className="section relative isolate flex min-h-[90vh] flex-col items-center justify-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid grid-cols-3 items-center gap-3 px-2">
        {watermarks.map((w) => (
          <img key={w.src} src={w.src} alt="" className={`h-[60vh] w-full rounded-2xl object-cover opacity-20 ${w.tilt}`} />
        ))}
      </div>

      {[8, 24, 76, 90].map((x, i) => (
        <motion.span key={x} aria-hidden className="absolute text-rose" style={{ left: `${x}%`, top: `${15 + (i % 2) * 55}%` }}
          animate={{ y: [0, -16, 0] }} transition={{ repeat: Infinity, duration: 5 + i }}>
          {i % 2 ? <Flower2 size={34} /> : <Heart size={20} fill="currentColor" />}
        </motion.span>
      ))}
      <Cake size={90} strokeWidth={1} className="text-rose" aria-hidden />
      <h1 className="my-5 font-serif text-5xl font-bold sm:text-7xl">Happy Birthday, {data.name}!</h1>
      <p className="max-w-md font-hand text-2xl">{data.subtitle}</p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <button className="btn" onClick={() => setBurst(burst + 1)}>Celebrate 🎉</button>
        <a href="#memories" className="btn">A little more about us...</a>
        {burst > 0 && Array.from({ length: 50 }, (_, i) => (
          <motion.i key={`${burst}-${i}`} aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-3 w-2"
            style={{ background: colors[i % 4] }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(i * 2.4) * (60 + (i % 7) * 20), y: [0, -100 - (i % 5) * 30, 200], rotate: i * 70, opacity: 0 }}
            transition={{ duration: 1.8 }} />
        ))}
      </div>
    </section>
  );
}