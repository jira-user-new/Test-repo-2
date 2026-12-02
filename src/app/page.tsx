import { Suspense } from 'react';
import { Shopfront } from '@/components/shopfront';

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <main
          className="text-muted-foreground mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
          role="status"
        >
          Loading phones…
        </main>
      }
    >
      <Shopfront />
    </Suspense>
  );
}
