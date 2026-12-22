import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/Cta";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { principles } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "UV Consultants is a technology consulting and engineering partner based in India, serving Indian and international businesses.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Consultants who can build. Engineers who can listen." lead="UV Consultants is a technology consulting and engineering partner based in India. We work with Indian and international businesses that want technology to carry more of the load." image="/images/skyline.webp" alt="Modern city skyline at sunrise, reflected in calm water" />
      <section className="section">
        <div className="wrap split">
          <h2>Advice and delivery belong together.</h2>
          <div className="prose">
            <p>Many businesses hire one firm for the plan and another for the build. The plan loses something on the way, and nobody owns the result.</p>
            <p>We keep both under one roof. The people who study your business stay close to the people who write the code. When something changes, and it will, the conversation is short.</p>
            <p>Being based in India gives our clients access to strong engineering talent. Working in small, dedicated teams means they always know who is doing the work.</p>
          </div>
        </div>
      </section>
      <figure className="wide-photo"><Image src="/images/boardroom.webp" alt="Three colleagues talking in a glass-walled office above the city" fill sizes="100vw" /></figure>
      <section className="section" id="approach">
        <div className="wrap">
          <p className="eyebrow">Our approach</p>
          <h2>From Insight to Impact</h2>
          <Process detailed />
        </div>
      </section>
      <section className="trust">
        <div className="wrap trust-in">
          <h2>What we hold ourselves to</h2>
          <ul>{principles.map((p) => <li key={p.name}><h3>{p.name}</h3><p>{p.text}</p></li>)}</ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
