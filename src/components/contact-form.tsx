"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry-form";
import { interests } from "@/lib/content";

export function ContactForm() {
  const params = useSearchParams();
  const interest = params.get("interest") || undefined;
  return <EnquiryForm defaultInterest={interest && interests.includes(interest) ? interest : interest} />;
}
