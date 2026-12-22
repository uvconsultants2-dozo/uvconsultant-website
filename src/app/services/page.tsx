import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { ServicePlate } from "@/components/ServicePlate";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Salesforce consulting, digital transformation, mobile and web applications, and data analytics from UV Consultants.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Four practices. One accountable partner." lead="Take one service on its own, or combine them. The same team thinking runs through all four: understand the business first, then engineer the answer." image="/images/tower.webp" alt="Corner of a glass office tower seen from below" />
      <section className="section">
        <div className="wrap rows">
          {services.map((s) => (
            <article key={s.slug} className="row">
              <ServicePlate slug={s.slug} />
              <div>
                <h2>{s.name}</h2>
                <p className="lead">{s.summary}</p>
                <ul className="inline-list">{s.capabilities.map((c) => <li key={c.title}>{c.title}</li>)}</ul>
                <Link href={`/services/${s.slug}`} className="link"><span>Learn More<span className="sr-only"> about {s.name}</span></span> <Arrow /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="note-band">
        <div className="wrap note-in">
          <h2>Need people rather than a project?</h2>
          <div>
            <p className="lead">Add dedicated developers to your team, or build a complete offshore team that works only for you.</p>
            <Link href="/engagement-models" className="link">See engagement models <Arrow /></Link>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
