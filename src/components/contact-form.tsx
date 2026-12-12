"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry-form";

const allowed = [
  "Career counselling",
  "Study abroad",
  "MBBS abroad",
  "Indian campus or online",
  "Test series",
  "Franchise",
];

export function ContactForm() {
  const params = useSearchParams();
  const interest = params.get("interest") || undefined;
  return <EnquiryForm defaultInterest={interest && allowed.includes(interest) ? interest : undefined} />;
}
