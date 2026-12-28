"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { data } from "@/data/birthdayData";

export default function LoveLetter() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const total = data.letter.length;
  useEffect(() => {
    if (!seen) return;
    if (reduce) { setN(total); return; }
    const t = setInterval(() => setN((v) => Math.min(v + 1, total)), 35);
    return () => clearInterval(t);
  }, [seen, reduce, total]);
  return (
    <section id="letter" className="section">
      <h2 className="title">A letter from my heart...</h2>
      <div ref={ref} className="paper tape mx-auto max-w-2xl bg-[repeating-linear-gradient(transparent_0_31px,#eadccb_31px_32px)] p-7 text-left font-hand text-2xl leading-8 sm:p-12">
        <p className="sr-only">{data.letter}</p>
        <div className="grid whitespace-pre-line" aria-hidden>
          <p className="invisible [grid-area:1/1]">{data.letter}</p>
          <p className="[grid-area:1/1]">{data.letter.slice(0, n)}</p>
        </div>
      </div>
      {n < total && <button className="mt-4 underline" onClick={() => setN(total)}>Show the whole letter</button>}
    </section>
  );
}
