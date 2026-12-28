"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { data } from "@/data/birthdayData";

function Photo({ src, alt, contain }: { src: string; alt: string; contain?: boolean }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <span className="absolute inset-0 flex items-center justify-center bg-beige p-3 text-sm">Add your photo: public{src}</span>;
  return <Image src={src} alt={alt} fill sizes={contain ? "90vw" : "(max-width:640px) 90vw, 320px"}
    className={contain ? "object-contain" : "object-cover"} onError={() => setMissing(true)} />;
}

const tilt = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"];
const shape = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]"];

export default function MemoryGallery() {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = data.photos[active];
  return (
    <section id="memories" className="section">
      <h2 className="title">Our Little Memories</h2>
      <div className="columns-1 gap-8 pt-4 sm:columns-2 lg:columns-3">
        {data.photos.map((p, i) => (
          <button key={p.image} onClick={() => { setActive(i); dialog.current?.showModal(); }}
            className={`paper tape mb-10 block w-full break-inside-avoid p-3 transition duration-300 hover:rotate-0 hover:scale-[1.03] ${tilt[i % 6]}`}>
            <span className={`relative block ${shape[i % 3]}`}><Photo src={p.image} alt={p.caption} /></span>
            <span className="mt-3 block font-hand text-2xl">{p.caption}</span>
            <span className="block text-xs">{p.date}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="paper fixed w-[min(92vw,700px)] p-4 text-center text-brown backdrop:bg-brown/80">
        <button autoFocus aria-label="Close photo" className="mb-2 ml-auto block p-1" onClick={() => dialog.current?.close()}><X /></button>
        {current && <>
          <div className="relative h-[60vh]"><Photo key={current.image} src={current.image} alt={current.caption} contain /></div>
          <p className="mt-3 font-hand text-3xl">{current.caption}</p>
        </>}
      </dialog>
    </section>
  );
}
