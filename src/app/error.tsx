'use client';

type ShopErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ShopError({ reset }: ShopErrorProps) {
  return (
    <main className="mx-auto grid min-h-[60vh] max-w-xl content-center justify-items-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold">The shop could not load</h1>
      <p className="text-muted-foreground text-pretty">
        Please try again in a moment.
      </p>
      <button
        className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring min-h-11 px-5 font-semibold transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
        onClick={reset}
        type="button"
      >
        Try again
      </button>
    </main>
  );
}
