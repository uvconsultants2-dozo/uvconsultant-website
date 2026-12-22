import { site } from "@/data/site";
import { PageHero } from "./PageHero";

export function Legal({ title, lead, sections }: { title: string; lead: string; sections: [string, string][] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={lead} />
      <div className="wrap article-body prose">
        {!site.legalApproved && <p className="alert">Draft for review. This text has not yet been approved by a legal adviser.</p>}
        {sections.map(([h, t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}
      </div>
    </>
  );
}
