import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] content-center justify-items-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">
        That page is not part of this shop.
      </p>
      <Link
        className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring min-h-11 px-5 py-3 font-semibold transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
        href="/"
      >
        Browse phones
      </Link>
    </main>
  );
}
