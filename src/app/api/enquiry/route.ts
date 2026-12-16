import { deliverEnquiry } from "@/lib/deliver-enquiry";

const interests = new Set([
  "Career Architect",
  "IELTS Preparation",
  "Study Abroad",
  "International Branch Campus",
  "India Admissions",
  "Medical Admissions",
  "Online Courses",
  "Education Loan",
  "Ticket Booking",
  "Hostel or Hotel Booking",
  "Franchise",
]);

const hits = new Map<string, number[]>();

function clientKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function limited(key: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(key) || []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return Response.json({ error: "This request could not be accepted." }, { status: 403 });
  }

  if (limited(clientKey(request))) {
    return Response.json(
      { error: "Too many requests. Please wait a few minutes or call +91 98964 75223." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const location = typeof body.location === "string" ? body.location.trim() : "";
  const interest = typeof body.interest === "string" ? body.interest : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 80) {
    return Response.json({ error: "Enter your name." }, { status: 400 });
  }
  if (!/^[0-9+\s-]{8,18}$/.test(phone)) {
    return Response.json({ error: "Enter a phone number we can call." }, { status: 400 });
  }
  if (email && (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return Response.json({ error: "Enter a valid email, or leave this blank." }, { status: 400 });
  }
  if (location.length < 2 || location.length > 80) {
    return Response.json({ error: "Enter your city or location." }, { status: 400 });
  }
  if (!interests.has(interest)) {
    return Response.json({ error: "Choose what you are asking about." }, { status: 400 });
  }
  if (message.length > 1000) {
    return Response.json({ error: "Keep the note under 1,000 characters." }, { status: 400 });
  }

  try {
    const delivery = await deliverEnquiry({ name, phone, email, location, interest, message });
    return Response.json({ ok: true, delivery });
  } catch (error) {
    console.error("enquiry email failed", error instanceof Error ? error.name : "unknown");
    return Response.json(
      { error: "We could not email this request. Please call or WhatsApp +91 98964 75223." },
      { status: 502 },
    );
  }
}
