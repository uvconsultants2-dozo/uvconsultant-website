import { z } from "zod";

export const topics = {
  salesforce: "Salesforce Consulting & Development",
  "digital-transformation": "Digital Transformation",
  "mobile-web-applications": "Mobile & Web Applications",
  "data-analytics": "Data Analytics & BI",
  teams: "Dedicated developers or teams",
  careers: "Careers",
  other: "Something else",
} as const;

export type Topic = keyof typeof topics;

/** The same rules run in the browser and on the server. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().max(200).pipe(z.email("Enter an email address like name@company.com.")),
  company: z.string().trim().max(150, "Use 150 characters or fewer.").optional(),
  topic: z.enum(Object.keys(topics) as [Topic, ...Topic[]], "Choose a topic."),
  message: z.string().trim().min(20, "Tell us a little more, at least 20 characters.").max(4000, "Use 4,000 characters or fewer."),
  consent: z.literal("yes", "Tick the box so that we can reply to you."),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof Enquiry;
    out[key] ??= issue.message;
  }
  return out;
}
