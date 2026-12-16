"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { interests, site } from "@/lib/content";
import { readEnquiryProfile, saveEnquiryProfile } from "@/lib/enquiry-access";
import { inboxFormFields } from "@/lib/enquiry-mail";

const aliases: Record<string, string> = {
  "Career counselling": "Career Architect",
  "Study abroad": "Study Abroad",
  "MBBS abroad": "Medical Admissions",
  "Indian campus or online": "India Admissions",
  "Test series": "IELTS Preparation",
};

type Fields = {
  name: string;
  phone: string;
  email: string;
  location: string;
  interest: string;
  message: string;
  company: string;
};

const empty: Fields = {
  name: "",
  phone: "",
  email: "",
  location: "",
  interest: interests[0],
  message: "",
  company: "",
};

export function EnquiryForm({
  defaultInterest,
  embedded = false,
  watchRedirect = true,
  onSubmitted,
}: {
  defaultInterest?: string;
  embedded?: boolean;
  watchRedirect?: boolean;
  onSubmitted?: () => void;
}) {
  const fieldId = useId();
  const nameId = `${fieldId}-name`;
  const phoneId = `${fieldId}-phone`;
  const emailId = `${fieldId}-email`;
  const interestId = `${fieldId}-interest`;
  const locationId = `${fieldId}-location`;
  const messageId = `${fieldId}-message`;
  const companyId = `${fieldId}-company`;
  const shell = embedded
    ? ""
    : "rounded-2xl border border-border bg-card p-5 shadow-[0_20px_50px_-32px_rgba(14,74,70,0.55)] sm:p-6";
  const [fields, setFields] = useState<Fields>({
    ...empty,
    interest:
    defaultInterest && interests.includes(aliases[defaultInterest] ?? defaultInterest)
      ? (aliases[defaultInterest] ?? defaultInterest)
      : interests[0],
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (!watchRedirect) return;
    const sent = new URLSearchParams(window.location.search).get("enquiry") === "sent";
    if (!sent) return;
    if (!readEnquiryProfile()) saveEnquiryProfile({ name: "", interest: "", location: "" });
    setStatus("sent");
  }, [watchRedirect]);

  function sendToInbox(current: Fields, stay = false) {
    const form = document.createElement("form");
    form.method = "POST";
    form.action = `https://formsubmit.co/${site.workEmail}`;
    form.acceptCharset = "UTF-8";
    if (stay) {
      let frame = document.getElementById("enquiry-mail-frame");
      if (!frame) {
        frame = document.createElement("iframe");
        frame.id = "enquiry-mail-frame";
        frame.setAttribute("name", "enquiry-mail-frame");
        frame.hidden = true;
        document.body.append(frame);
      }
      form.target = "enquiry-mail-frame";
    }
    const nextUrl = stay ? "" : `${window.location.origin}${window.location.pathname}?enquiry=sent`;
    const values = inboxFormFields(
      {
        name: current.name.trim(),
        phone: current.phone.trim(),
        email: current.email.trim(),
        location: current.location.trim(),
        interest: current.interest,
        message: current.message.trim(),
      },
      nextUrl,
    );
    if (stay) delete values._next;
    for (const [name, value] of Object.entries(values)) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.append(input);
    }
    document.body.append(form);
    form.submit();
  }

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[0-9+\s-]{8,18}$/.test(fields.phone.trim())) {
      next.phone = "Enter a phone number we can call.";
    }
    if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      next.email = "Enter a valid email, or leave this blank.";
    }
    if (fields.location.trim().length < 2) next.location = "Enter your city or location.";
    if (fields.location.trim().length > 80) next.location = "Keep the location under 80 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    setServerError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = (await response.json()) as { error?: string; delivery?: "email" | "form" };
      if (!response.ok) {
        setStatus("error");
        setServerError(data.error || "The request could not be sent. Please call us.");
        return;
      }
      saveEnquiryProfile({
        name: fields.name.trim(),
        interest: fields.interest,
        location: fields.location.trim(),
      });
      if (data.delivery === "form") sendToInbox(fields, Boolean(onSubmitted));
      if (onSubmitted) {
        onSubmitted();
        return;
      }
      if (data.delivery !== "form") setStatus("sent");
    } catch {
      setStatus("error");
      setServerError("Network error. Please call +91 98964 75223.");
    }
  }

  if (status === "sent") {
    const name = fields.name.trim();
    const phone = fields.phone.trim();
    return (
      <div className={shell || undefined} role="status">
        <p className="font-heading text-2xl">Request emailed</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {name ? `Thank you, ${name}. ` : ""}
          This request was emailed to {site.workEmail}.
          {phone ? ` The desk will follow up on ${phone}.` : " The admissions desk will follow up with you."}
        </p>
        <Button
          className="mt-5 h-11 rounded-full px-4"
          variant="outline"
          onClick={() => {
            setFields({ ...empty, interest: fields.interest });
            setStatus("idle");
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={shell || undefined} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={nameId}>Full name</Label>
          <Input
            id={nameId}
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            className="h-11 bg-white"
          />
          {errors.name ? (
            <p id={`${nameId}-error`} className="text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={phoneId}>Phone</Label>
          <Input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
            className="h-11 bg-white"
          />
          {errors.phone ? (
            <p id={`${phoneId}-error`} className="text-sm text-destructive">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={emailId}>Email (optional)</Label>
          <Input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${emailId}-error` : undefined}
            className="h-11 bg-white"
          />
          {errors.email ? (
            <p id={`${emailId}-error`} className="text-sm text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={interestId}>I am asking about</Label>
          <select
            id={interestId}
            name="interest"
            value={fields.interest}
            onChange={(event) => update("interest", event.target.value)}
            className="h-11 rounded-lg border border-input bg-white px-2.5 text-sm"
          >
            {interests.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        <Label htmlFor={locationId}>Location</Label>
        <Input
          id={locationId}
          name="location"
          autoComplete="address-level2"
          placeholder="City and state"
          value={fields.location}
          onChange={(event) => update("location", event.target.value)}
          aria-invalid={Boolean(errors.location)}
          aria-describedby={errors.location ? `${locationId}-error` : undefined}
          className="h-11 bg-white"
        />
        {errors.location ? (
          <p id={`${locationId}-error`} className="text-sm text-destructive">
            {errors.location}
          </p>
        ) : null}
      </div>
      <div className="mt-4 grid gap-2">
        <Label htmlFor={messageId}>What should we know?</Label>
        <Textarea
          id={messageId}
          name="message"
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Class or degree, preferred countries, and a good time to call."
          className="min-h-28 bg-white"
          maxLength={1000}
        />
      </div>
      <div className="hidden" aria-hidden>
        <Label htmlFor={companyId}>Company</Label>
        <Input
          id={companyId}
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={fields.company}
          onChange={(event) => update("company", event.target.value)}
        />
      </div>
      {status === "error" ? (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {serverError}
        </p>
      ) : null}
      <Button type="submit" className="mt-5 h-12 w-full rounded-full text-base" disabled={status === "sending"}>
        {status === "sending" ? "Sending request…" : "Request a callback"}
      </Button>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        These details are emailed to {site.workEmail} so the desk can reply. They are not added to a mailing list.
      </p>
    </form>
  );
}
