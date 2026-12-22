import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms for using the UV Consultants website.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal
      title="Terms & Conditions"
      lead="The terms that apply when you use this website."
      sections={[
        ["Using this website", "You may browse and share pages from this website for lawful purposes. Please do not try to disrupt it or gain access to systems behind it."],
        ["Information, not advice", "Articles and scenarios are general information. Scenarios marked as illustrative do not describe real client projects. Please seek specific advice before you act on them."],
        ["Our services", "Any work we do for you is covered by a separate written agreement. Nothing on this website is an offer or a guarantee of a particular result."],
        ["Intellectual property", "The UV Consultants name, logo, text and design belong to UV Consultants or its licensors. Product names mentioned here belong to their owners, and mentioning them does not imply a partnership."],
        ["Links", "We are not responsible for the content of other websites that we link to."],
        ["Liability", "We take care to keep this website accurate and available, but we provide it as it is, as far as the law allows."],
        ["Governing law", "These terms are governed by the laws of India."],
      ]}
    />
  );
}
