export type EnquiryMessage = {
  name: string;
  phone: string;
  email: string;
  location: string;
  interest: string;
  message: string;
};

export function oneLine(value: string) {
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

export function inboxFormFields(enquiry: EnquiryMessage, nextUrl: string) {
  const fields: Record<string, string> = {
    name: enquiry.name,
    phone: enquiry.phone,
    location: enquiry.location,
    interest: enquiry.interest,
    message: enquiry.message || "No extra note.",
    _subject: `NovvoEduversity enquiry: ${oneLine(enquiry.interest)}`,
    _template: "table",
    _captcha: "false",
    _next: nextUrl,
  };
  if (enquiry.email) {
    fields.email = enquiry.email;
    fields._replyto = enquiry.email;
  }
  return fields;
}
