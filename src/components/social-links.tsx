import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/contact-icons";
import { site } from "@/lib/content";

const links = [
  { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
];

export function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const itemClass =
    tone === "dark"
      ? "inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-[#d4b06a] transition-colors hover:bg-[#d4b06a] hover:text-[#0c3c3c]"
      : "inline-flex size-10 items-center justify-center rounded-full bg-[#e4efeb] text-[#0c3c3c] transition-colors hover:bg-[#0c3c3c] hover:text-[#d4b06a]";

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label} page for NovvoEduversity`}
            title={label}
            className={itemClass}
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
