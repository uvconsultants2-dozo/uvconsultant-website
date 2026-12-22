export type ServiceSlug =
  | "salesforce"
  | "digital-transformation"
  | "mobile-web-applications"
  | "data-analytics";

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Short label for the capability strip, split across two lines. */
  strip: [string, string?];
  summary: string;
  headline: string;
  intro: string;
  signs: string[];
  capabilities: { title: string; text: string }[];
  outcome: string;
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "salesforce",
    name: "Salesforce Consulting & Development",
    strip: ["Salesforce", "Consulting & Development"],
    summary:
      "Get more value from Salesforce with expert implementation and custom solutions.",
    headline: "Salesforce that fits the way you sell and serve.",
    intro:
      "Many teams own Salesforce but still run the business from spreadsheets. We shape the platform around your real process, so people use it because it helps them.",
    signs: [
      "Sales and service teams keep their own spreadsheets",
      "Reports disagree with each other",
      "Small changes take weeks and break something else",
      "Salesforce does not talk to finance or operations",
    ],
    capabilities: [
      { title: "Implementation", text: "Set up Sales, Service and Experience Cloud around your process, from data model to go-live." },
      { title: "Custom development", text: "Build with Apex, Lightning Web Components and Flow where standard features stop." },
      { title: "Integration", text: "Connect Salesforce with ERP, finance, marketing and support systems." },
      { title: "Health check and support", text: "Review an existing org, fix what slows it down, and keep it improving." },
    ],
    outcome: "One trusted view of every customer, and a platform your team can keep changing.",
    image: "/images/boardroom.webp",
    imageAlt: "Three colleagues talking in a glass-walled office above the city",
  },
  {
    slug: "digital-transformation",
    name: "Digital Transformation",
    strip: ["Digital", "Transformation"],
    summary: "Modernise your business with intelligent technology.",
    headline: "Modernise the business, one sound decision at a time.",
    intro:
      "Transformation fails when it starts with a tool. We start with how work moves through your business, find where it stalls, and modernise in steps you can measure.",
    signs: [
      "Approvals and handovers live in email",
      "Old systems are costly to run and risky to change",
      "The same data is typed in more than once",
      "Teams wait on IT for simple changes",
    ],
    capabilities: [
      { title: "Process and systems review", text: "Map how work happens today, and rank what to change by value and effort." },
      { title: "Workflow automation", text: "Remove manual steps, chasing and re-keying from everyday operations." },
      { title: "Legacy modernisation", text: "Move ageing applications to a maintainable, cloud-ready architecture in stages." },
      { title: "Applied AI", text: "Use AI for specific jobs such as document handling or triage, with people in control." },
    ],
    outcome: "Fewer manual steps, clearer ownership, and systems that are ready for the next change.",
    image: "/images/tower.webp",
    imageAlt: "Corner of a glass office tower seen from below",
  },
  {
    slug: "mobile-web-applications",
    name: "Mobile & Web Applications",
    strip: ["Mobile & Web", "Applications"],
    summary: "Build scalable and engaging applications for your users.",
    headline: "Applications people choose to use.",
    intro:
      "From customer portals to field apps, we design and engineer products that are quick, clear and built to grow with your user base.",
    signs: [
      "An idea is ready but there is no team to build it",
      "The current app is slow or hard to maintain",
      "Customers call because self-service does not work",
      "Web and mobile feel like two different companies",
    ],
    capabilities: [
      { title: "Product design", text: "Turn a business need into flows, prototypes and an interface that users understand." },
      { title: "Web engineering", text: "Portals, platforms and internal tools on modern, well-supported frameworks." },
      { title: "Mobile engineering", text: "iOS and Android apps, native or cross-platform, chosen on fit rather than fashion." },
      { title: "Quality and release", text: "Automated tests, accessibility, security checks and a calm release process." },
    ],
    outcome: "A product you can release often, extend safely and own completely.",
    image: "/images/team.webp",
    imageAlt: "An engineering team working together in a bright office",
  },
  {
    slug: "data-analytics",
    name: "Data Analytics & BI",
    strip: ["Data & Analytics"],
    summary: "Turn data into insights for smarter decisions.",
    headline: "Numbers your leadership team can act on.",
    intro:
      "Dashboards are easy to make and easy to ignore. We fix the data underneath first, then design reporting around the decisions you need to take.",
    signs: [
      "Month-end reporting takes days of manual work",
      "Two teams bring two versions of the same number",
      "Dashboards exist but nobody opens them",
      "Useful data is locked inside separate systems",
    ],
    capabilities: [
      { title: "Data foundations", text: "Bring sources together in a clean, documented and secure data model." },
      { title: "Dashboards and BI", text: "Reporting in tools such as Power BI or Tableau, built around decisions." },
      { title: "Data engineering", text: "Dependable pipelines that refresh on time and flag problems early." },
      { title: "Forecasting", text: "Practical models for demand, risk and planning where the data supports them." },
    ],
    outcome: "One agreed set of numbers, available when the decision is being made.",
    image: "/images/insight.webp",
    imageAlt: "Laptop on a white desk showing business charts",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
