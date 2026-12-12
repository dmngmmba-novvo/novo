export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16" role="status" aria-live="polite">
      <div className="h-4 w-32 animate-pulse rounded bg-muted" />
      <div className="mt-4 h-12 w-2/3 animate-pulse rounded bg-muted" />
      <div className="mt-6 h-40 animate-pulse rounded-2xl bg-muted" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
