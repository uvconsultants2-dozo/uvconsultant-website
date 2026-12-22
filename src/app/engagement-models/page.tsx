import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { ModelIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { engagementModels } from "@/data/content";

export const metadata: Metadata = {
  title: "Engagement Models",
  description: "Dedicated developers, dedicated offshore teams, project-based delivery, and consulting and managed services.",
  alternates: { canonical: "/engagement-models" },
};

export default function EngagementModels() {
  return (
    <>
      <PageHero eyebrow="Engagement models" title="Work with us, your way." lead="Choose the shape that suits the work in front of you. You can start with one model and move to another as your needs change." image="/images/team.webp" alt="An engineering team working together in a bright office" />
      <section className="section">
        <div className="wrap">
          {engagementModels.map((m) => (
            <article key={m.id} id={m.id} className="model">
              <ModelIcon id={m.id} />
              <div><h2>{m.name}</h2><p className="lead">{m.short}</p></div>
              <dl>
                <dt>Best when</dt><dd>{m.best}</dd>
                <dt>How it works</dt><dd>{m.how}</dd>
                <dt>You look after</dt><dd>{m.you}</dd>
                <dt>We look after</dt><dd>{m.us}</dd>
              </dl>
            </article>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
