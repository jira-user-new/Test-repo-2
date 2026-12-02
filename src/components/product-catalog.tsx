import type { Phone } from '@/lib/products';
import { formatPrice } from '@/lib/products';
import { PhoneArtwork } from '@/components/phone-artwork';

type ProductCatalogProps = {
  products: Phone[];
  hasFilters: boolean;
  onAdd: (productId: string) => void;
  onClearFilters: () => void;
};

export function ProductCatalog({
  products,
  hasFilters,
  onAdd,
  onClearFilters,
}: ProductCatalogProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-container border-border bg-card border border-dashed px-6 py-12 text-center">
        <h2 className="text-xl font-semibold">No phones match your search</h2>
        <p className="text-muted-foreground mt-2">
          Try another model name or clear the filters to see every phone.
        </p>
        {hasFilters && (
          <button
            className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring mt-6 min-h-11 px-5 font-medium transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={onClearFilters}
            type="button"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-label="Phone collection">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <article
            className="rounded-container border-border bg-card motion-safe:animate-fade-up flex h-full flex-col border p-3 shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
            key={product.id}
            style={{ animationDelay: `${index * 40}ms` }}
          >
            <PhoneArtwork name={product.name} palette={product.palette} />
            <div className="flex flex-1 flex-col gap-3 p-1 pt-4">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg leading-6 font-semibold text-balance">
                  {product.name}
                </h2>
                <span className="bg-muted text-muted-foreground shrink-0 rounded-full px-2.5 py-1 text-xs font-medium capitalize">
                  {product.category}
                </span>
              </div>
              <p className="text-muted-foreground text-base leading-6 text-pretty">
                {product.description}
              </p>
              <p className="text-muted-foreground mt-auto text-sm font-medium">
                {product.storage} storage
              </p>
              <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                <span className="text-xl font-semibold tabular-nums">
                  {formatPrice(product.price)}
                </span>
                <button
                  className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring min-h-11 px-4 text-sm font-semibold transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]"
                  onClick={() => onAdd(product.id)}
                  type="button"
                >
                  Add to bag
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
