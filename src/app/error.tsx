"use client";

import { PageHero } from "@/components/PageHero";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <PageHero eyebrow="Something went wrong" title="This page did not load." lead="Please try again. If it keeps happening, come back in a few minutes.">
      <button type="button" className="btn btn-primary" onClick={reset}>Try again</button>
    </PageHero>
  );
}
