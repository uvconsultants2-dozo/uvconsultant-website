export type Insight = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  minutes: number;
  body: { heading?: string; text: string[]; list?: string[] }[];
};

export const insights: Insight[] = [
  {
    slug: "before-you-start-a-salesforce-project",
    category: "Salesforce",
    title: "Six questions to answer before a Salesforce project",
    summary: "Most difficult implementations were difficult before anyone logged in. These questions surface the problems early.",
    minutes: 4,
    body: [
      { text: ["A Salesforce project is rarely short of features. What is usually missing is agreement on how the business should work once the platform is live. Settle these six points first and the build becomes much simpler."] },
      { heading: "1. Which decision should improve?", text: ["Pick one or two decisions, such as which deals to focus on this week. If a requirement does not support a decision or remove work, question it."] },
      { heading: "2. Who owns each stage of the process?", text: ["Name a person for every stage from lead to renewal. A field without an owner is a field that will be empty in three months."] },
      { heading: "3. Which records are worth moving?", text: ["Old data carries old problems. Decide what is needed for daily work, archive the rest, and clean records before the move rather than after it."] },
      { heading: "4. What must connect on day one?", text: ["List every system that touches a customer. Then mark the few that must be connected at launch. The others can follow in a second release."] },
      { heading: "5. Where will you accept the standard way?", text: ["Every custom feature has to be maintained. Use standard features for common work, and save custom development for what makes your business different."] },
      { heading: "6. Who looks after it afterwards?", text: ["Agree who approves changes, who makes them and how often they are released. Platforms decline when everyone can ask and nobody decides."] },
      { heading: "A simple test", text: ["If two leaders give different answers to the first question, pause. An hour spent aligning them is cheaper than a month spent rebuilding."] },
    ],
  },
  {
    slug: "making-an-offshore-team-work",
    category: "Engineering teams",
    title: "How to make an offshore team feel like your own",
    summary: "Distance is rarely the real problem. Unclear ownership is. Here is a working rhythm that helps.",
    minutes: 4,
    body: [
      { text: ["Offshore teams struggle when they are treated as a queue: tickets go in, code comes out. They do well when they understand the goal and are trusted with part of the product."] },
      { heading: "Give the team an area, not only tasks", text: ["Let the team own something whole, such as the checkout or the reporting module. Ownership improves decisions, because the people making them live with the result."] },
      { heading: "Protect a few shared hours", text: ["You do not need a full overlapping day. Two or three dependable hours are enough for stand-ups, reviews and quick questions. Everything else should work in writing."] },
      { heading: "Use one set of standards", text: ["One backlog, one definition of done and one code review process. Two standards quickly become two products."] },
      { heading: "Watch these early signals", text: ["Check them in the first six weeks:"], list: ["Questions come early, before work starts", "Pull requests are small and reviewed within a day", "The team suggests changes to the plan", "Knowledge is written down, not held by one person"] },
      { heading: "Start small and then grow", text: ["Begin with a lead and one or two engineers. Add people once the rhythm is steady. A small team with context will usually outpace a large one without it."] },
    ],
  },
  {
    slug: "dashboards-people-use",
    category: "Data & BI",
    title: "Why dashboards get ignored, and how to fix it",
    summary: "If a dashboard does not change what someone does next, it is decoration. Start from the decision instead.",
    minutes: 3,
    body: [
      { text: ["Most reporting projects begin with the question: what data do we have? A better first question is: what will someone do differently after looking at this?"] },
      { heading: "Start with a meeting", text: ["Find a regular meeting where decisions are made. Write down the questions people ask in it. Those questions are your first version."] },
      { heading: "Agree the definitions", text: ["Revenue can mean booked, billed or received. Write one definition for each number, name an owner, and show the definition next to the figure."] },
      { heading: "Show less", text: ["Five numbers with context beat thirty without it. For each one, show the target, the trend and the point at which someone should act."] },
      { heading: "Make trust visible", text: ["Show when the data was last refreshed. Flag gaps openly. People forgive a missing number. They do not forgive a wrong one."] },
      { heading: "Remove what nobody opens", text: ["Review usage every quarter and retire unused reports. A smaller set is easier to trust and cheaper to maintain."] },
    ],
  },
  {
    slug: "modernise-legacy-systems-in-stages",
    category: "Digital Transformation",
    title: "Modernise legacy systems without stopping the business",
    summary: "A full rewrite is the riskiest option and often the first one suggested. A staged approach is safer.",
    minutes: 4,
    body: [
      { text: ["Old systems hold years of business rules, many of them undocumented. Replacing everything at once means rediscovering all of those rules under deadline pressure. Working in stages lets you learn at a safer pace."] },
      { heading: "Understand before you replace", text: ["Trace the main journeys through the current system. Note what it does, who depends on it and what happens when it fails."] },
      { heading: "Put a clean edge around it", text: ["Add an interface layer between the old system and everything that uses it. Once other applications talk to that layer, you can change what sits behind it."] },
      { heading: "Move one capability at a time", text: ["Choose something useful but contained, such as customer notifications. Move it, run both versions side by side, compare the results, then switch."] },
      { heading: "Know when to stop", text: ["Not everything needs replacing. A stable module that rarely changes can stay where it is, behind the new interface, for years."] },
      { heading: "Questions for your first workshop", text: ["Bring these to the table:"], list: ["Which part of the system slows the business most?", "Which part would hurt most if it failed tomorrow?", "Who still understands how it works?", "What could we move in the next three months?"] },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);
