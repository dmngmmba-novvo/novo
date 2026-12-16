import nodemailer from "nodemailer";
import { site } from "@/lib/content";

export type EnquiryMessage = {
  name: string;
  phone: string;
  email: string;
  location: string;
  interest: string;
  message: string;
};

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function enquiryBody(enquiry: EnquiryMessage) {
  return [
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email || "Not provided"}`,
    `Location: ${enquiry.location}`,
    `Asking about: ${enquiry.interest}`,
    "",
    enquiry.message || "No extra note.",
  ].join("\n");
}

export async function deliverEnquiry(enquiry: EnquiryMessage) {
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!pass) return "manual" as const;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: {
      user: site.workEmail,
      pass,
    },
  });

  await transporter.sendMail({
    from: `NovvoEduversity website <${site.workEmail}>`,
    to: site.workEmail,
    replyTo: enquiry.email || undefined,
    subject: `Enquiry: ${oneLine(enquiry.interest)} — ${oneLine(enquiry.name)}`,
    text: enquiryBody(enquiry),
  });

  return "email" as const;
}
