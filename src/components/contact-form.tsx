"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { interests } from "@/lib/content";

export function ContactForm() {
  const params = useSearchParams();
  const interest = params.get("interest") || undefined;
  return (
    <EnquiryPanel
      image="/images/scenes/counselling.jpg"
      alt="A counsellor speaking with a student"
      eyebrow="Enquiry form"
      title="Send the details for a callback."
      copy="Share a name, phone number, and city. The desk replies about counselling, admissions, or a partnership."
      defaultInterest={interest && interests.includes(interest) ? interest : interest}
    />
  );
}
