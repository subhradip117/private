"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { data } from "@/data/birthdayData";

export default function LoveNotes() {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section id="notes" className="section">
      <h2 className="title">Little Things I Love About You</h2>
      <div className="flex flex-wrap justify-center gap-7">
        {data.notes.map((n, i) => {
          const shown = open.includes(i);
          return (
            <button key={n.title} aria-expanded={shown}
              onClick={() => setOpen(shown ? open.filter((x) => x !== i) : [...open, i])}
              className={`paper tape torn flex min-h-44 w-64 flex-col items-center justify-center gap-3 p-6 ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
              <Heart size={20} className="text-rose" fill={shown ? "currentColor" : "none"} />
              <span className="font-serif text-2xl font-bold">{n.title}</span>
              {shown
                ? <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="font-hand text-2xl">{n.message}</motion.span>
                : <span className="text-xs">tap to read</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
