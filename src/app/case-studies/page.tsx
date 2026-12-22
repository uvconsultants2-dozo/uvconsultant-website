import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { scenarios } from "@/data/content";
import { getService } from "@/data/services";

export const metadata: Metadata = {
  title: "Real Challenges, Practical Solutions",
  description: "Illustrative scenarios that show how UV Consultants approaches common business and technology challenges.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudies() {
  return (
    <>
      <PageHero eyebrow="Our impact" title="Real challenges. Practical solutions." lead="These scenarios are illustrative. They describe common situations and how we would approach them, not named client projects. Verified case studies will appear here once clients have approved them." />
      <div className="wrap scenarios">
        {scenarios.map((s) => {
          const service = getService(s.service);
          return (
            <article key={s.id} id={s.id} className="scenario">
              <header>
                <p className="tag">Illustrative scenario</p>
                <h2>{s.title}</h2>
                <p>{s.industry}</p>
              </header>
              <div>
                <h3>The challenge</h3>
                <p>{s.challenge}</p>
                <h3>How we would approach it</h3>
                <ol>{s.approach.map((a) => <li key={a}>{a}</li>)}</ol>
                <h3>What good looks like</h3>
                <p>{s.result}</p>
                {service && <Link href={`/services/${service.slug}`} className="link">{service.name} <Arrow /></Link>}
              </div>
            </article>
          );
        })}
      </div>
      <Cta />
    </>
  );
}
