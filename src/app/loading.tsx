export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10" role="status" aria-live="polite">
      <div className="h-3 w-24 animate-pulse rounded bg-muted" />
      <div className="mt-3 h-9 w-1/2 max-w-md animate-pulse rounded bg-muted" />
      <div className="mt-5 h-28 animate-pulse rounded-2xl bg-muted" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
