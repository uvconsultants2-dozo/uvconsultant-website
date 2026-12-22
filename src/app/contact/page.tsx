import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell UV Consultants what you are trying to achieve and start a conversation.",
  alternates: { canonical: "/contact" },
};

const next = [
  ["We read it properly", "A consultant looks at your note, not an automated system."],
  ["We talk", "A short call to understand the business goal and what is in the way."],
  ["You get a clear view", "What we suggest, how we would work, and whether we are the right fit."],
];

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you are trying to achieve." lead="A few lines are enough to start. You do not need a finished brief." />
      <section className="wrap contact">
        <ContactForm />
        <aside>
          <h2>What happens next</h2>
          <ol>{next.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}</ol>
          <h2>Where we are</h2>
          <p>{site.location}, working with Indian and international clients.</p>
          {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
          {site.phone && <p><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a></p>}
        </aside>
      </section>
    </>
  );
}
