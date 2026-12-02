'use client';

import { CATEGORIES, type PhoneCategory } from '@/lib/products';

type ProductFiltersProps = {
  query: string;
  selectedCategory: PhoneCategory;
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: PhoneCategory) => void;
};

export function ProductFilters({
  query,
  selectedCategory,
  onQueryChange,
  onCategoryChange,
}: ProductFiltersProps) {
  return (
    <section
      aria-label="Filter phones"
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <label className="flex w-full max-w-md flex-col gap-2 font-medium">
        Search phones
        <input
          className="rounded-control border-border bg-card placeholder:text-muted-foreground focus-visible:outline-ring min-h-11 w-full border px-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2"
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search models or storage"
          type="search"
          value={query}
        />
      </label>
      <fieldset className="min-w-0">
        <legend className="text-sm font-medium">Browse by type</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.value;

            return (
              <button
                aria-pressed={isSelected}
                className={`focus-visible:outline-ring min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isSelected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card hover:bg-muted'
                }`}
                key={category.value}
                onClick={() => onCategoryChange(category.value)}
                type="button"
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
