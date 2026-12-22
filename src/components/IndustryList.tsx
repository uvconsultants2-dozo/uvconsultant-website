"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { industries } from "@/data/content";
import { Arrow } from "./Icons";

export function IndustryList() {
  const [on, setOn] = useState(0);
  return (
    <div className="ind">
      <ul className="ind-list">
        {industries.map((item, n) => (
          <li key={item.id} className={n === on ? "on" : ""}>
            <Link href={`/industries#${item.id}`} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(n)} onFocus={() => setOn(n)}>
              <span className="ind-thumb"><Image src={item.image} alt="" fill sizes="(max-width: 760px) 40vw, 1px" /></span>
              <span className="ind-copy"><span className="ind-name">{item.name.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}<span className="word">{w}</span></span>)}</span><span className="ind-text">{item.text}</span></span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
      <div className="ind-photo" aria-hidden="true">
        {industries.map((item, n) => <Image key={item.id} src={item.image} alt="" fill sizes="(max-width: 760px) 1px, (max-width: 1100px) 120vw, 75vw" className={n === on ? "on" : ""} />)}
      </div>
    </div>
  );
}
