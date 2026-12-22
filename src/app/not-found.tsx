import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero eyebrow="Page not found" title="This page is not here." lead="The link may be old, or the address may have a typing mistake.">
      <Link href="/" className="btn btn-primary">Go to the homepage <Arrow /></Link>
    </PageHero>
  );
}
