import type { Metadata } from "next";
import { Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { ServicePlate } from "@/components/ServicePlate";
import { engagementModels, scenarios } from "@/data/content";
import { getService, services } from "@/data/services";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return { title: service.name, description: `${service.summary} ${service.outcome}`, alternates: { canonical: `/services/${service.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const scenario = scenarios.find((s) => s.service === service.slug);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero eyebrow={service.name} title={service.headline} lead={service.intro} image={service.image} alt={service.imageAlt}>
        <Link href={`/contact?topic=${service.slug}`} className="btn btn-primary">Discuss Your Project <Arrow /></Link>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>When to talk to us</h2>
            <ul className="ticks">{service.signs.map((s) => <li key={s}><Check aria-hidden strokeWidth={2.5} /> {s}</li>)}</ul>
          </div>
          <div className="split-art"><ServicePlate slug={service.slug} /></div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>What we do</h2>
          <dl className="caps">
            {service.capabilities.map((c) => <div key={c.title}><dt>{c.title}</dt><dd>{c.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="outcome on-dark">
        <div className="wrap outcome-in">
          <p className="eyebrow">What you should end up with</p>
          <p className="outcome-text">{service.outcome}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Ways to work together</h2>
            <ul className="plain-list">
              {engagementModels.map((m) => <li key={m.id}><Link href={`/engagement-models#${m.id}`}><strong>{m.name}</strong> <span>{m.short}</span></Link></li>)}
            </ul>
          </div>
          {scenario ? (
            <article className="case-lite">
              <p className="tag">Illustrative scenario</p>
              <h3>{scenario.title}</h3>
              <p>{scenario.challenge}</p>
              <Link href={`/case-studies#${scenario.id}`} className="link">Read the scenario <Arrow /></Link>
            </article>
          ) : (
            <article className="case-lite">
              <h3>How we run the work</h3>
              <p>Every engagement follows five steps, from discovery to long-term support, with something visible to review at each one.</p>
              <Link href="/about#approach" className="link">See our approach <Arrow /></Link>
            </article>
          )}
        </div>
      </section>

      <nav className="wrap more" aria-label="Other services">
        <h2>Other services</h2>
        <ul>{others.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name} <Arrow /></Link></li>)}</ul>
      </nav>
      <Cta />
    </>
  );
}
