import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { industries } from "@/data/content";

export const metadata: Metadata = {
  title: "Industries",
  description: "How technology can help financial services, manufacturing, retail and e-commerce, healthcare and professional services.",
  alternates: { canonical: "/industries" },
};

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Every industry has its own pressure points." lead="Good engineering travels well. What changes is the regulation, the pace and the people using the system. Here is where we see technology making a practical difference." />
      <div className="sectors">
        {industries.map((i) => (
          <section key={i.id} id={i.id} className="sector" aria-labelledby={`${i.id}-t`}>
            <div className="sector-photo"><Image src={i.image} alt={i.alt} fill sizes="(max-width: 900px) 100vw, 52vw" /></div>
            <div className="sector-copy">
              <h2 id={`${i.id}-t`}>{i.name}</h2>
              <p className="lead">{i.pressure}</p>
              <h3>Where technology can help</h3>
              <ul>{i.areas.map((a) => <li key={a}>{a}</li>)}</ul>
              <Link href="/contact" className="link">Talk about your business <Arrow /></Link>
            </div>
          </section>
        ))}
      </div>
      <Cta />
    </>
  );
}
