import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { getInsight, insights } from "@/data/insights";

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const a = getInsight((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.summary, alternates: { canonical: `/insights/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.summary, images: ["/images/og.jpg"] } };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();
  const next = insights[(insights.indexOf(a) + 1) % insights.length];
  return (
    <>
      <article>
        <PageHero eyebrow={a.category} title={a.title} lead={a.summary}><p className="meta">{a.minutes} minute read</p></PageHero>
        <div className="wrap article-body prose">
          {a.body.map((b, n) => (
            <section key={b.heading ?? n}>
              {b.heading && <h2>{b.heading}</h2>}
              {b.text.map((t) => <p key={t}>{t}</p>)}
              {b.list && <ul>{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
        </div>
      </article>
      <nav className="wrap more" aria-label="Next article">
        <h2>Read next</h2>
        <ul><li><Link href={`/insights/${next.slug}`}>{next.title} <Arrow /></Link></li><li><Link href="/insights">All insights <Arrow /></Link></li></ul>
      </nav>
      <Cta />
    </>
  );
}
