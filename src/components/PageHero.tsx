import Image from "next/image";
import type { ReactNode } from "react";

type Props = { eyebrow: string; title: string; lead?: string; image?: string; alt?: string; children?: ReactNode };

/** Inner page opening. With an image, one arm of the V carries it. */
export function PageHero({ eyebrow, title, lead, image, alt = "", children }: Props) {
  return (
    <section className={`ph${image ? " ph-img" : ""}`}>
      {image && (
        <>
          <span className="ph-glass" aria-hidden="true" />
          <div className="ph-photo"><Image src={image} alt={alt} fill preload sizes="(max-width: 900px) 100vw, 52vw" /></div>
          <span className="ph-band" aria-hidden="true" />
        </>
      )}
      <div className="wrap ph-in">
        <div className="ph-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
