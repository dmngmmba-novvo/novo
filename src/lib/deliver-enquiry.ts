import nodemailer from "nodemailer";
import { site } from "@/lib/content";
import { enquiryBody, oneLine, type EnquiryMessage } from "@/lib/enquiry-mail";

export async function deliverEnquiry(enquiry: EnquiryMessage) {
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!pass) return "form" as const;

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
