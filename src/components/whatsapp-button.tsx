import { site } from "@/lib/content";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      className="fixed bottom-20 right-4 z-40 inline-flex h-12 items-center rounded-full bg-[#1fad5a] px-4 text-sm font-semibold text-white shadow-lg md:bottom-6"
    >
      WhatsApp us
    </a>
  );
}
