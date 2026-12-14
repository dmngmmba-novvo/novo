"use client";

import { useState } from "react";
import { ChatIcon, WhatsAppIcon } from "@/components/contact-icons";
import { site } from "@/lib/content";

const replies: Array<{ match: RegExp; answer: string }> = [
  {
    match: /ielts/i,
    answer: "IELTS preparation is offered online. Open the IELTS page or send an enquiry and the desk will share the current plan.",
  },
  {
    match: /loan|ticket|hostel|hotel/i,
    answer: "Add-on support covers education loans, ticket booking, and hostel or hotel booking abroad.",
  },
  {
    match: /country|uk|germany|dubai|ireland|canada|australia/i,
    answer: "Open Countries to see destination banners, university counts, and the universities listed for each place.",
  },
  {
    match: /career|architect|counsel/i,
    answer: "Career Architect counselling looks at strengths and direction before a course or country is chosen.",
  },
  {
    match: /medical|mbbs|india/i,
    answer: "Medical admissions cover India and abroad. India admissions and online courses are also available.",
  },
  {
    match: /phone|call|contact|whatsapp|email/i,
    answer: `Call or WhatsApp ${site.phone}, or email ${site.workEmail}.`,
  },
];

function whatsappHref(text?: string) {
  const message = text?.trim()
    ? `Hello NovvoEduversity, ${text.trim()}`
    : "Hello NovvoEduversity, I would like guidance on study options.";
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([
    "Hello. Ask about countries, IELTS, services, or how to contact the desk.",
  ]);
  const lastQuestion = messages.filter((_, index) => index % 2 === 1).at(-1);

  function send() {
    const text = input.trim();
    if (!text) return;
    const found = replies.find((item) => item.match.test(text));
    setMessages((current) => [
      ...current,
      text,
      found?.answer ??
        `I can help with countries, services, IELTS, and contact details. For a personal reply, continue on WhatsApp at ${site.phone}.`,
    ]);
    setInput("");
  }

  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2 md:bottom-6">
      {open ? (
        <div className="w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-border bg-white p-3 shadow-xl">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#0c3c3c]">
              <ChatIcon className="size-4" />
              Novvo assistant
            </p>
            <button type="button" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <div className="mt-2 max-h-52 space-y-2 overflow-y-auto text-sm" aria-live="polite">
            {messages.map((message, index) => (
              <p
                key={`${message}-${index}`}
                className={`rounded-xl px-3 py-2 ${index % 2 === 0 ? "bg-secondary" : "bg-muted"}`}
              >
                {message}
              </p>
            ))}
          </div>
          <form
            className="mt-2 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              Ask the assistant
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="h-10 min-w-0 flex-1 rounded-full border border-input px-3 text-sm"
              placeholder="Ask a question"
            />
            <button type="submit" className="h-10 rounded-full bg-primary px-3 text-sm text-white">
              Send
            </button>
          </form>
          <a
            href={whatsappHref(input || lastQuestion)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex h-10 items-center justify-center gap-2 rounded-full bg-[#1fad5a] text-sm font-semibold text-white"
          >
            <WhatsAppIcon className="size-4" />
            Continue on WhatsApp
          </a>
        </div>
      ) : null}

      <div className="flex items-center gap-2">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp us"
          title="WhatsApp us"
          className="inline-flex size-12 items-center justify-center rounded-full bg-[#1fad5a] text-white shadow-lg"
        >
          <WhatsAppIcon className="size-6" />
        </a>
        <button
          type="button"
          className="inline-flex size-12 items-center justify-center rounded-full bg-[#0c3c3c] text-white shadow-lg"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Chat"
          title="Chat"
        >
          <ChatIcon className="size-6" />
        </button>
      </div>
    </div>
  );
}
