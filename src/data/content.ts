export const engagementModels = [
  {
    id: "dedicated-developers",
    name: "Dedicated Developers",
    short: "Add skilled engineers to your team.",
    best: "You have a team and a plan, and need more hands or a missing skill.",
    how: "Engineers join your stand-ups, tools and code reviews. You set the priorities.",
    you: "Daily direction and backlog",
    us: "People, continuity and support",
  },
  {
    id: "dedicated-teams",
    name: "Dedicated Teams",
    short: "An offshore team that works only for you.",
    best: "You need lasting capacity without building a new office or hiring function.",
    how: "A complete team with a lead, engineers and QA, working to your roadmap and your overlap hours.",
    you: "Roadmap and goals",
    us: "Team, delivery rhythm and quality",
  },
  {
    id: "project-based-delivery",
    name: "Project-Based Delivery",
    short: "A defined scope, delivered end to end.",
    best: "You know the outcome you want and prefer one accountable partner.",
    how: "We agree the scope, milestones and acceptance criteria first, then deliver in visible stages.",
    you: "Requirements and sign-off",
    us: "Plan, build, test and handover",
  },
  {
    id: "consulting-managed-services",
    name: "Consulting & Managed Services",
    short: "Advice first, then steady care.",
    best: "You want senior guidance, or someone to run and improve what you already have.",
    how: "Start with a focused review. Continue with a monthly service for support and improvement.",
    you: "Business priorities",
    us: "Advice, monitoring and upkeep",
  },
] as const;

export const industries = [
  {
    id: "financial-services",
    name: "Financial Services",
    text: "Secure workflows, clear audit trails and faster customer onboarding.",
    pressure: "Regulation, legacy cores and customers who expect answers in minutes.",
    areas: ["Digital onboarding journeys", "CRM for relationship teams", "Reporting and reconciliation", "Secure customer portals"],
    image: "/images/financial-services.webp",
    alt: "Tall stone and glass atrium with morning light",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    text: "Connected operations, from the shop floor to the finance team.",
    pressure: "Thin margins, supply swings and plant data that never reaches the people who plan.",
    areas: ["Production and quality dashboards", "Dealer and distributor portals", "Maintenance and field service apps", "ERP and CRM integration"],
    image: "/images/manufacturing.webp",
    alt: "Long automated production line in a clean factory hall",
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-commerce",
    text: "One view of stock, orders and customers across every channel.",
    pressure: "Customers move between store, web and phone, and expect the brand to keep up.",
    areas: ["Commerce and loyalty apps", "Order and inventory visibility", "Customer service on Salesforce", "Demand and basket analytics"],
    image: "/images/retail.webp",
    alt: "Clothing rail and folded garments in a minimal store",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    text: "Calmer journeys for patients and less admin for clinicians.",
    pressure: "Sensitive data, stretched staff and systems that do not share information.",
    areas: ["Appointment and patient portals", "Referral and case workflows", "Operational dashboards", "Privacy-led application design"],
    image: "/images/healthcare.webp",
    alt: "Two clinicians talking in a bright hospital corridor",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    text: "Better visibility of clients, projects and people.",
    pressure: "Knowledge sits in inboxes, and utilisation is known only after the month has closed.",
    areas: ["Client and matter management", "Resource and project reporting", "Proposal and document automation", "Client collaboration portals"],
    image: "/images/professional-services.webp",
    alt: "Two professionals in discussion at the end of a long meeting table",
  },
] as const;

export const process = [
  { name: "Discover", text: "Understand your goals.", detail: "We listen, look at the systems you have, and agree what success means in business terms." },
  { name: "Design", text: "Plan the solution.", detail: "You see the architecture, the experience and the plan before anything is built." },
  { name: "Develop", text: "Build with quality.", detail: "Short cycles, working software and reviewed code. You can see progress every week." },
  { name: "Validate", text: "Test and ensure excellence.", detail: "Function, security, performance and accessibility are tested, and your users try it early." },
  { name: "Deliver", text: "Support long-term success.", detail: "A planned release, a proper handover, and support for as long as you need it." },
] as const;

export const principles = [
  { name: "Business-first approach", text: "We ask what the business needs before we suggest any technology." },
  { name: "Flexible engagement", text: "One engineer, a full team or a fixed project. Change the shape as you grow." },
  { name: "Technical expertise", text: "Senior engineers stay close to the work, from architecture to release." },
  { name: "Transparent delivery", text: "Clear plans, visible progress and early warning when something changes." },
  { name: "Long-term partnership", text: "We build so that you can own it, and stay on when you want us to." },
] as const;

/** Illustrative only. Replace with verified case studies when clients approve them. */
export const scenarios = [
  {
    id: "one-customer-view",
    service: "salesforce",
    industry: "Professional Services",
    title: "Five spreadsheets, one customer view",
    challenge: "Sales, service and finance each keep their own customer list. Nobody trusts the pipeline report.",
    approach: ["Map the lead-to-invoice process with each team", "Redesign the Salesforce data model and clean the records", "Connect finance so invoices appear on the account", "Train a small group of owners in each team"],
    result: "A single customer record, and a pipeline review that runs from one screen.",
  },
  {
    id: "plant-to-plan",
    service: "data-analytics",
    industry: "Manufacturing",
    title: "From plant data to a planning decision",
    challenge: "Machines and quality checks produce data all day, but planners see it a week later in a manual report.",
    approach: ["Agree the ten numbers that drive planning", "Build a governed data model across plant and ERP", "Automate the refresh and flag missing data", "Design a dashboard for the morning meeting"],
    result: "Planners start the day with yesterday's facts instead of last week's estimate.",
  },
  {
    id: "extra-engineering-capacity",
    service: "mobile-web-applications",
    industry: "Retail & E-commerce",
    title: "A roadmap bigger than the team",
    challenge: "The in-house product team is strong but small. Good ideas wait months for a free developer.",
    approach: ["Start with two dedicated developers inside the existing team", "Share one backlog, one code review process and agreed overlap hours", "Add QA and a team lead as the work grows", "Document as you go so that knowledge stays in-house"],
    result: "More of the roadmap moving at once, with standards still set by the client's own team.",
  },
] as const;
