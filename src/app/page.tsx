import type { Metadata } from "next";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { HeroVisual } from "@/components/HeroVisual";
import { Arrow, ModelIcon, ServiceIcon } from "@/components/Icons";
import { IndustryList } from "@/components/IndustryList";
import { Mesh } from "@/components/Mesh";
import { Process } from "@/components/Process";
import { ServicePlate } from "@/components/ServicePlate";
import { StoryDialog } from "@/components/StoryDialog";
import { engagementModels, principles, scenarios } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const outcomes = [
  "Automate and streamline processes",
  "Unlock the power of your data",
  "Scale with flexible talent",
  "Innovate faster",
];

export default function Home() {
  const scenario = scenarios[0];
  return (
    <>
      <section className="hero">
        <HeroVisual />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow">{site.positioning}</p>
            <h1>Technology Expertise. <span>Built Around Your Business.</span></h1>
            <p className="lead">{site.description}</p>
            <div className="hero-cta">
              <Link href="/services" className="btn btn-primary">Explore Our Services <Arrow /></Link>
              <StoryDialog />
            </div>
          </div>
        </div>
      </section>

      <section className="strip" aria-label="Core capabilities">
        <ul className="wrap">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>
                <ServiceIcon slug={s.slug} />
                <span>{s.strip[0]} {s.strip[1] && <><br />{s.strip[1]}</>}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="focus" aria-labelledby="focus-title">
        <div className="focus-photo">
          <Image src="/images/boardroom.webp" alt="Three colleagues talking in a glass-walled office above the city" fill sizes="(max-width: 900px) 100vw, 66vw" />
        </div>
        <span className="focus-glass" aria-hidden="true" />
        <div className="wrap">
          <div className="focus-copy">
            <span className="rule" aria-hidden="true" />
            <h2 id="focus-title">Your Business Challenges. <br />Our Focus.</h2>
            <p className="lead">From disconnected systems to limited engineering capacity, we help businesses turn technology challenges into measurable business outcomes.</p>
            <ul className="ticks">
              {outcomes.map((o) => <li key={o}><Check aria-hidden strokeWidth={2.5} /> {o}</li>)}
            </ul>
            <Link href="/about#approach" className="link">Discover How <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="svc-head">
            <p className="eyebrow">What we do</p>
            <h2 id="services-title">End-to-End Technology Solutions</h2>
          </div>
          <div className="svc">
            {services.map((s) => (
              <article key={s.slug} className={`svc-item svc-${s.slug}${s.slug === "digital-transformation" ? " on-dark" : ""}`}>
                <Link href={`/services/${s.slug}`}>
                  <ServicePlate slug={s.slug} />
                  <div className="svc-copy">
                    <h3>{s.name}</h3>
                    <p>{s.summary}</p>
                    <span className="link"><span>Learn More<span className="sr-only"> about {s.name}</span></span> <Arrow /></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="models on-dark" aria-labelledby="models-title">
        <Mesh className="models-mesh" />
        <div className="wrap models-in">
          <div className="models-head">
            <p className="eyebrow">Flexible engagement models</p>
            <h2 id="models-title">Work With Us, Your Way.</h2>
            <Link href="/engagement-models" className="link">Compare the models <Arrow /></Link>
          </div>
          <ul>
            {engagementModels.map((m) => (
              <li key={m.id}>
                <Link href={`/engagement-models#${m.id}`}>
                  <ModelIcon id={m.id} />
                  <h3>{m.name}</h3>
                  <p>{m.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="impact" aria-labelledby="impact-title">
        <div className="wrap impact-top">
          <div>
            <p className="eyebrow">Our impact</p>
            <h2 id="impact-title">Real Challenges. <br />Practical Solutions.</h2>
          </div>
          <p className="lead">We start with the problem in front of your team, agree what a good result looks like, and choose the simplest technology that gets you there.</p>
        </div>
        <div className="impact-body">
          <div className="impact-photo">
            <Image src="/images/insight.webp" alt="Laptop on a white desk showing business charts" fill sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
          <article className="case">
            <p className="tag">Illustrative scenario</p>
            <h3>{scenario.title}</h3>
            <dl>
              <dt>The challenge</dt><dd>{scenario.challenge}</dd>
              <dt>How we would approach it</dt><dd>{scenario.approach[0]}, redesign the Salesforce data model, then connect finance to the account.</dd>
              <dt>What good looks like</dt><dd>{scenario.result}</dd>
            </dl>
            <Link href="/case-studies" className="link">View all scenarios <Arrow /></Link>
          </article>
        </div>
      </section>

      <section className="industries" aria-labelledby="ind-title">
        <div className="wrap">
          <div className="ind-head">
            <p className="eyebrow">Industries we serve</p>
            <h2 id="ind-title">Technology for Every Industry.</h2>
          </div>
        </div>
        <IndustryList />
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <p className="eyebrow">Our approach</p>
          <h2 id="process-title">From Insight to Impact</h2>
          <Process />
        </div>
      </section>

      <section className="trust" aria-labelledby="trust-title">
        <div className="wrap trust-in">
          <div>
            <h2 id="trust-title">A partner you can hold to account.</h2>
            <p className="lead">Five commitments shape how we work with every client, whatever the size of the engagement.</p>
          </div>
          <ul>
            {principles.map((p) => <li key={p.name}><h3>{p.name}</h3><p>{p.text}</p></li>)}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
