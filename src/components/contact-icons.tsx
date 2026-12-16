export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.38-1.4a10 10 0 0 0 4.66 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 13.98c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.4-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.08 1-2.36.24-.25.64-.36.86-.36h.62c.2 0 .46-.07.72.55.27.64.9 2.2.98 2.36.08.16.13.35.03.56-.1.2-.16.33-.31.51-.16.18-.33.4-.47.54-.16.16-.32.33-.14.64.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.16.49.13.67-.08.18-.2.77-.9.98-1.2.2-.31.41-.26.68-.16.28.1 1.76.83 2.06.98.3.15.5.23.57.35.08.13.08.74-.16 1.42Z" />
    </svg>
  );
}

export function FacebookIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M14.5 8.5V6.8c0-.7.5-1.3 1.3-1.3H17V3h-2.2C12.4 3 11 4.5 11 6.8v1.7H9v2.7h2V21h3.2v-9.8h2.3l.4-2.7h-2.7Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.7" cy="7.3" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M6.4 9.2H3.8V20h2.6V9.2ZM5.1 4a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 5.1 4ZM20.2 13.3c0-2.6-1.4-4.3-3.8-4.3-1.3 0-2.2.6-2.7 1.5V9.2h-2.6c0 .7 0 10.8 0 10.8h2.6v-6c0-.3 0-.7.1-1 .3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20h2.6v-6.7Z" />
    </svg>
  );
}

export function ChatIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M2.8 9.2 12 5l9.2 4.2L12 13.4 2.8 9.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 11.1v3.1c0 1.6 2.1 3.2 4.8 3.2s4.8-1.6 4.8-3.2v-3.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M21.2 9.2v4.2" stroke="#d4b06a" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="21.2" cy="15" r="1.2" fill="#d4b06a" />
      <circle cx="8.2" cy="17.6" r="2.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8.2 15.4v4.4M6.2 17.6h4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}
