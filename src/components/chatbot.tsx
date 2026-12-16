"use client";

import { useEffect, useRef, useState } from "react";
import { EnquiryDialog } from "@/components/enquiry-dialog";
import { ChatIcon, WhatsAppIcon } from "@/components/contact-icons";
import { readEnquiryProfile, type EnquiryProfile } from "@/lib/enquiry-access";
import { site } from "@/lib/content";

type ChatMessage = { role: "assistant" | "user"; text: string };

function welcome(profile: EnquiryProfile) {
  const name = profile.name ? `Hi ${profile.name}. ` : "Hi. ";
  const interest = profile.interest ? ` I see you asked about ${profile.interest}.` : "";
  return `${name}Ask me in your own words. I will answer simply, from what NovvoEduversity actually offers.${interest}`;
}

function whatsappHref(text?: string) {
  const message = text?.trim()
    ? `Hello NovvoEduversity, ${text.trim()}`
    : "Hello NovvoEduversity, I would like guidance on study options.";
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function Chatbot() {
  const [profile, setProfile] = useState<EnquiryProfile | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const thread = useRef<HTMLDivElement>(null);
  const lastQuestion = [...messages].reverse().find((message) => message.role === "user")?.text;

  useEffect(() => {
    const saved = readEnquiryProfile();
    setProfile(saved);
    if (saved) setMessages([{ role: "assistant", text: welcome(saved) }]);
    function refresh() {
      const next = readEnquiryProfile();
      setProfile(next);
      if (next) {
        setMessages((current) => (current.length ? current : [{ role: "assistant", text: welcome(next) }]));
      }
    }
    window.addEventListener("novvo-enquiry", refresh);
    return () => window.removeEventListener("novvo-enquiry", refresh);
  }, []);

  useEffect(() => {
    thread.current?.scrollTo({ top: thread.current.scrollHeight });
  }, [messages, pending]);

  function unlockChat() {
    const saved = readEnquiryProfile();
    setProfile(saved);
    setFormOpen(false);
    setOpen(true);
    if (saved) setMessages([{ role: "assistant", text: welcome(saved) }]);
  }

  function toggleChat() {
    if (!profile) {
      setFormOpen(true);
      setOpen(false);
      return;
    }
    setOpen((value) => !value);
  }

  async function send() {
    const text = input.trim();
    if (!text || pending || !profile) return;
    const history = [...messages, { role: "user" as const, text }];
    setMessages(history);
    setInput("");
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-8),
          visitor: profile,
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setError(data.error || `The assistant could not answer. Call ${site.phone}.`);
        return;
      }
      setMessages((current) => [...current, { role: "assistant", text: data.reply! }]);
    } catch {
      setError(`Network error. Call or WhatsApp ${site.phone}.`);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2 md:bottom-6">
      <EnquiryDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        description="Fill this in first. After you submit, the assistant can answer from the pages on this site."
        onSubmitted={unlockChat}
      />
      {open && profile ? (
        <div className="w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-border bg-white p-3 shadow-xl">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#0c3c3c]">
              <ChatIcon className="size-4" />
              Novvo assistant
            </p>
            <button type="button" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <div ref={thread} className="mt-2 max-h-72 space-y-2 overflow-y-auto text-sm" aria-live="polite">
            {messages.map((message, index) => (
              <p
                key={`${message.role}-${index}`}
                className={`rounded-xl px-3 py-2 leading-5 ${message.role === "assistant" ? "bg-secondary text-[#0c3c3c]" : "bg-[#0c3c3c] text-white"}`}
              >
                {message.text}
              </p>
            ))}
            {pending ? <p className="rounded-xl bg-secondary px-3 py-2 text-[#0c3c3c]">Looking through the site…</p> : null}
          </div>
          {error ? (
            <p className="mt-2 text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <form
            className="mt-2 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              void send();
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
              placeholder="Ask about a country or course"
              maxLength={500}
              disabled={pending}
            />
            <button type="submit" className="h-10 rounded-full bg-primary px-3 text-sm text-white disabled:opacity-60" disabled={pending}>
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
        <p className="relative rounded-full bg-[#d4b06a] px-3 py-1.5 text-sm font-semibold text-[#0c3c3c] shadow-lg">
          Ask Ai
          <span
            aria-hidden
            className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 bg-[#d4b06a]"
          />
        </p>
        <button
          type="button"
          className="inline-flex size-12 items-center justify-center rounded-full bg-[#0c3c3c] text-white shadow-lg"
          onClick={toggleChat}
          aria-expanded={open || formOpen}
          aria-label="Ask Ai"
        >
          <ChatIcon className="size-7" />
        </button>
      </div>
    </div>
  );
}
