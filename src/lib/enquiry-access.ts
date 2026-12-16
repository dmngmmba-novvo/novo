export type EnquiryProfile = {
  name: string;
  interest: string;
  location: string;
};

const KEY = "novvo-enquiry";

export function readEnquiryProfile(): EnquiryProfile | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<EnquiryProfile>;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      name: typeof parsed.name === "string" ? parsed.name : "",
      interest: typeof parsed.interest === "string" ? parsed.interest : "",
      location: typeof parsed.location === "string" ? parsed.location : "",
    };
  } catch {
    return null;
  }
}

export function saveEnquiryProfile(profile: EnquiryProfile) {
  window.localStorage.setItem(KEY, JSON.stringify(profile));
  window.dispatchEvent(new Event("novvo-enquiry"));
}
