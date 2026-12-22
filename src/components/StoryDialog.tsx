"use client";

import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./Icons";

const scenes = [
  { image: "/images/skyline.webp", title: "Every business runs on technology.", text: "Not every business feels that technology is running for them." },
  { image: "/images/manufacturing.webp", title: "Systems that do not talk.", text: "Data nobody trusts. Good ideas waiting for engineers." },
  { image: "/images/boardroom.webp", title: "So we start with the business.", text: "What are you trying to achieve, and what stands in the way?" },
  { image: "/images/team.webp", title: "Then we bring the engineering.", text: "Consultants and dedicated offshore teams, working as part of yours." },
  { image: "/images/tower.webp", title: "Technology. Expertise. Business Transformation.", text: "That is UV Consultants." },
];
const SCENE_MS = 6000;

/** A short, silent brand story. To use a filmed video later, replace the stage with a <video>. */
export function StoryDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = i === scenes.length - 1;

  useEffect(() => {
    if (!open || !playing) return;
    const t = setTimeout(() => (last ? setPlaying(false) : setI(i + 1)), SCENE_MS);
    return () => clearTimeout(t);
  }, [open, playing, i, last]);

  const start = () => {
    setI(0);
    setOpen(true);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    ref.current?.showModal();
  };
  const go = (n: number) => { setPlaying(false); setI(n); };
  const toggle = () => {
    if (!playing && last) setI(0);
    setPlaying(!playing);
  };

  return (
    <>
      <button type="button" className="btn btn-line story-open" onClick={start}>
        <span className="story-play"><Play aria-hidden fill="currentColor" strokeWidth={0} /></span> Watch Our Story
      </button>
      <dialog
        ref={ref}
        className="story on-dark"
        aria-label="Our story"
        onClose={() => { setOpen(false); setPlaying(false); }}
        onClick={(e) => e.target === ref.current && ref.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && !last) go(i + 1);
          if (e.key === "ArrowLeft" && i > 0) go(i - 1);
        }}
      >
        {open && (
          <div className="story-stage">
            {scenes.map((s, n) => (
              <div key={s.image} className={`story-scene${n === i ? " on" : ""}`} aria-hidden={n !== i}>
                <Image src={s.image} alt="" fill sizes="(max-width: 1100px) 100vw, 1100px" loading="eager" />
                <div className="story-copy"><p className="story-title">{s.title}</p><p>{s.text}</p></div>
              </div>
            ))}
            <p className="sr-only" aria-live="polite">{`Scene ${i + 1} of ${scenes.length}: ${scenes[i].title} ${scenes[i].text}`}</p>
            <div className="story-bars" aria-hidden="true">
              {scenes.map((s, n) => <span key={s.image} className={n < i ? "done" : n === i ? (playing ? "run" : "done") : ""} />)}
            </div>
            <button type="button" className="story-btn story-close" aria-label="Close story" onClick={() => ref.current?.close()}><X aria-hidden /></button>
            <div className="story-ctl">
              <button type="button" className="story-btn" aria-label="Previous scene" disabled={i === 0} onClick={() => go(i - 1)}><ChevronLeft aria-hidden /></button>
              <button type="button" className="story-btn" aria-label={playing ? "Pause" : last ? "Play again" : "Play"} onClick={toggle}>{playing ? <Pause aria-hidden /> : <Play aria-hidden />}</button>
              <button type="button" className="story-btn" aria-label="Next scene" disabled={last} onClick={() => go(i + 1)}><ChevronRight aria-hidden /></button>
              {last && <Link href="/about" className="link">More about us <Arrow /></Link>}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
