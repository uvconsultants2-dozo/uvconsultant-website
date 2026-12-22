import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Careers",
  description: "Work with UV Consultants on technology consulting and engineering for Indian and international businesses.",
  alternates: { canonical: "/careers" },
};

const disciplines = [
  ["Salesforce", "Administrators, developers and consultants who care about how people use the platform."],
  ["Web and mobile engineering", "Front end, back end and mobile engineers who write code others can read."],
  ["Data and analytics", "Data engineers and BI developers who question the number before they chart it."],
  ["Quality engineering", "Testers who think like users and automate like engineers."],
  ["Consulting and delivery", "Business analysts and delivery leads who keep things simple and honest."],
];
const values = [
  ["Work near the decision", "You will talk to the people who use what you build, not only to a ticket."],
  ["Learn from the review", "Code and ideas are reviewed openly. Good feedback is part of the job at every level."],
  ["Say it early", "Raising a concern in week one is valued more than a brave rescue in week ten."],
];

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Do careful work with people who notice." lead="We look for engineers and consultants who are curious about the business behind the code." image="/images/team.webp" alt="An engineering team working together in a bright office">
        <Link href="/contact?topic=careers" className="btn btn-primary">Introduce Yourself <Arrow /></Link>
      </PageHero>
      <section className="section">
        <div className="wrap split">
          <h2>How we like to work</h2>
          <dl className="stack">{values.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap split">
          <div><h2>Skills we work with</h2><p className="lead gap">There are no open positions listed here today. If your skills fit one of these areas, send us a short note and we will keep it in mind.</p></div>
          <dl className="stack">{disciplines.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
    </>
  );
}
