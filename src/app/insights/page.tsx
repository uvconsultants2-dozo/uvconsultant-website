import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { insights } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical notes on Salesforce, engineering teams, data and modernisation from UV Consultants.",
  alternates: { canonical: "/insights" },
};

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Practical notes for people who run things." lead="Short reads on the decisions behind good technology. No jargon, and something you can use in your next meeting." />
      <div className="wrap articles">
        {insights.map((a) => (
          <article key={a.slug}>
            <Link href={`/insights/${a.slug}`}>
              <p className="meta">{a.category}<br />{a.minutes} minute read</p>
              <div><h2>{a.title}</h2><p>{a.summary}</p></div>
              <Arrow />
            </Link>
          </article>
        ))}
      </div>
      <Cta />
    </>
  );
}
