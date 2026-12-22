import { ArrowRight, Box, ChartNoAxesCombined, Cloud, Handshake, Settings, Smartphone, UserRoundPlus, UsersRound, type LucideIcon } from "lucide-react";
import type { ServiceSlug } from "@/data/services";

export const Arrow = () => <ArrowRight className="go" aria-hidden strokeWidth={1.75} />;

const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  salesforce: Cloud,
  "digital-transformation": Settings,
  "mobile-web-applications": Smartphone,
  "data-analytics": ChartNoAxesCombined,
};

const modelIcons: Record<string, LucideIcon> = {
  "dedicated-developers": UserRoundPlus,
  "dedicated-teams": UsersRound,
  "project-based-delivery": Box,
  "consulting-managed-services": Handshake,
};

export function ServiceIcon({ slug }: { slug: ServiceSlug }) {
  const Icon = serviceIcons[slug];
  return <Icon aria-hidden strokeWidth={1.4} />;
}

export function ModelIcon({ id }: { id: string }) {
  const Icon = modelIcons[id];
  return Icon ? <Icon aria-hidden strokeWidth={1.3} /> : null;
}
