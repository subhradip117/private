"use client";
import { motion } from "framer-motion";
import { data } from "@/data/birthdayData";

export default function FinalSurprise() {
  return (
    <section id="wish" className="relative scroll-mt-12 overflow-hidden bg-gradient-to-b from-ivory via-[#3d3150] to-[#191528] px-6 pb-24 pt-52 text-center text-ivory">
      {Array.from({ length: 40 }, (_, i) => (
        <motion.span key={i} aria-hidden className="absolute text-pink"
          style={{ left: `${(i * 37) % 100}%`, top: `${25 + ((i * 53) % 72)}%`, fontSize: i % 5 ? 8 : 18 }}
          animate={{ opacity: [0.2, 1, 0], y: -40 }} transition={{ repeat: Infinity, duration: 4 + (i % 5), delay: i % 7 }}>
          {i % 5 ? "✦" : "♥"}
        </motion.span>
      ))}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 2 }} className="relative mx-auto max-w-xl">
        <h2 className="title">And if I could make one birthday wish...</h2>
        <p className="font-hand text-3xl">{data.wish}</p>
        <p className="mt-16 whitespace-pre-line font-serif text-2xl">{data.finale}</p>
      </motion.div>
    </section>
  );
}
