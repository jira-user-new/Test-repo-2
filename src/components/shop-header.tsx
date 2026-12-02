type ShopHeaderProps = {
  bagCount: number;
  onOpenBag: () => void;
};

export function ShopHeader({ bagCount, onOpenBag }: ShopHeaderProps) {
  return (
    <header className="border-border bg-card/90 border-b">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          className="text-lg font-semibold tracking-tight"
          href="#main-content"
        >
          Mobile shop
        </a>
        <button
          aria-label={`Open shopping bag with ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
          className="rounded-control border-border bg-card hover:bg-muted focus-visible:outline-ring min-h-11 border px-4 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={onOpenBag}
          type="button"
        >
          Your bag <span className="ml-1 tabular-nums">{bagCount}</span>
        </button>
      </div>
    </header>
  );
}
