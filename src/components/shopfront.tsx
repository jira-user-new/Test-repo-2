'use client';

import { ProductCatalog } from '@/components/product-catalog';
import { ProductFilters } from '@/components/product-filters';
import { ShopHeader } from '@/components/shop-header';
import { ShoppingBagDialog } from '@/components/shopping-bag-dialog';
import { useShopfront } from '@/hooks/use-shopfront';

export function Shopfront() {
  const {
    addToBag,
    bagCount,
    bagItems,
    bagMessage,
    changeQuantity,
    clearFilters,
    closeBag,
    filteredProducts,
    isBagOpen,
    openBag,
    query,
    removeFromBag,
    selectedCategory,
    setCategory,
    setQuery,
  } = useShopfront();

  return (
    <div className="bg-background text-foreground min-h-screen">
      <a
        className={
          'rounded-control bg-card focus:outline-ring sr-only p-3 ' +
          'focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:outline-2'
        }
        href="#main-content"
      >
        Skip to content
      </a>
      <ShopHeader bagCount={bagCount} onOpenBag={openBag} />
      <main
        className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
        id="main-content"
      >
        <section
          className={
            'rounded-container border-border from-primary/10 via-background ' +
            'to-secondary/15 motion-safe:animate-fade-up border bg-linear-to-r ' +
            'px-6 py-8 sm:px-10 sm:py-12'
          }
        >
          <h1 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            Find your next phone.
          </h1>
          <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-6 text-pretty sm:text-lg">
            Explore models for every day and every budget.
          </p>
        </section>
        <ProductFilters
          onCategoryChange={setCategory}
          onQueryChange={setQuery}
          query={query}
          selectedCategory={selectedCategory}
        />
        <ProductCatalog
          hasFilters={Boolean(query || selectedCategory !== 'all')}
          onAdd={addToBag}
          onClearFilters={clearFilters}
          products={filteredProducts}
        />
        <p aria-live="polite" className="sr-only" role="status">
          {bagMessage}
        </p>
      </main>
      <ShoppingBagDialog
        items={bagItems}
        onChangeQuantity={changeQuantity}
        onClose={closeBag}
        onRemove={removeFromBag}
        open={isBagOpen}
      />
    </div>
  );
}
