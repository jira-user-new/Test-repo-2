export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading phone collection"
      className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      role="status"
    >
      <div className="rounded-container bg-muted h-40 animate-pulse sm:h-48" />
      <div className="rounded-container bg-muted h-20 animate-pulse" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            className="rounded-container bg-muted h-80 animate-pulse"
            key={`phone-skeleton-${index}`}
          />
        ))}
      </div>
    </main>
  );
}
