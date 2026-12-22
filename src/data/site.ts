/** Company details used across the site. Fill the null values before launch. */
export const site = {
  name: "UV Consultants",
  positioning: "Technology Consulting & Engineering Partner",
  tagline: "Technology. Expertise. Business Transformation.",
  description:
    "UV Consultants helps businesses modernise operations, build digital solutions and extend engineering capabilities through expert consulting and dedicated offshore teams.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "India",
  /** Public contact details: shown only once they are set. */
  email: null as string | null,
  phone: null as string | null,
  linkedin: null as string | null,
  /** Privacy and Terms carry a visible review notice while this is false. */
  legalApproved: false,
};

export const nav = [
  { label: "Services", href: "/services", menu: "services" },
  { label: "Industries", href: "/industries", menu: "industries" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;
