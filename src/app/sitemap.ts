import type { MetadataRoute } from "next";
import { insights } from "@/data/insights";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/services", ...services.map((s) => `/services/${s.slug}`), "/engagement-models", "/industries", "/about",
    "/case-studies", "/insights", ...insights.map((i) => `/insights/${i.slug}`), "/careers", "/contact", "/privacy", "/terms",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
