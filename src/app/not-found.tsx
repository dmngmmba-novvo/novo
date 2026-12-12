import { LinkButton } from "@/components/link-button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.18em] text-gold">Page not found</p>
      <h1 className="mt-3 font-heading text-4xl">This page is not on the map.</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The link may be old. Return to the overview, or book a session if you were trying to reach the desk.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <LinkButton href="/" className="h-11 rounded-full px-4">
          Go home
        </LinkButton>
        <LinkButton href="/contact" variant="outline" className="h-11 rounded-full px-4">
          Contact
        </LinkButton>
      </div>
    </section>
  );
}
