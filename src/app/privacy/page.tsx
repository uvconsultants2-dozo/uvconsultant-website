import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy Policy", description: "How UV Consultants handles personal information.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal
      title="Privacy Policy"
      lead="What we collect through this website, why we collect it, and the choices you have."
      sections={[
        ["What we collect", "When you use the contact form we receive your name, email address, company, chosen topic and message. We do not ask for sensitive personal information, so please do not include it."],
        ["Why we use it", "We use these details to reply to you and to discuss the work or role you asked about. We rely on the consent you give when you send the form."],
        ["Who can see it", "People at UV Consultants who need it to reply, and the service providers that host this website and deliver our email. We do not sell personal information."],
        ["Where it is processed", "We are based in India. Our service providers may process information in other countries, under their own security and data protection commitments."],
        ["How long we keep it", "We keep enquiries for as long as we need them to handle the conversation and meet legal duties, and then delete them."],
        ["Cookies", "This website does not set advertising or analytics cookies."],
        ["Your choices", "You can ask to see, correct or delete the information you sent us, or withdraw your consent, by writing to us through the contact page."],
      ]}
    />
  );
}
