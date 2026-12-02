'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { PhoneCategory } from '@/lib/products';
import { CATEGORIES, PRODUCTS, PRODUCTS_BY_ID } from '@/lib/products';

export function useShopfront() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const categoryParam = searchParams.get('category');
  const selectedCategory =
    CATEGORIES.find((category) => category.value === categoryParam)?.value ??
    'all';
  const [bag, setBag] = useState<Record<string, number>>({});
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagMessage, setBagMessage] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const searchableText =
        `${product.name} ${product.storage} ${product.description}`.toLocaleLowerCase();

      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [query, selectedCategory]);

  const bagItems = useMemo(
    () =>
      Object.entries(bag).flatMap(([productId, quantity]) => {
        const product = PRODUCTS_BY_ID.get(productId);
        return product ? [{ product, quantity }] : [];
      }),
    [bag],
  );
  const bagCount = bagItems.reduce((total, item) => total + item.quantity, 0);

  function updateFilters(changes: Partial<Record<'q' | 'category', string>>) {
    const nextParams = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(changes)) {
      if (value) nextParams.set(key, value);
      else nextParams.delete(key);
    }

    const search = nextParams.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, {
      scroll: false,
    });
  }

  function addToBag(productId: string) {
    const product = PRODUCTS_BY_ID.get(productId);
    if (!product) return;

    setBag((currentBag) => ({
      ...currentBag,
      [productId]: (currentBag[productId] ?? 0) + 1,
    }));
    setBagMessage(`${product.name} added to your bag.`);
  }

  function changeQuantity(productId: string, quantity: number) {
    setBag((currentBag) => {
      const nextBag = { ...currentBag };
      if (quantity > 0) nextBag[productId] = quantity;
      else delete nextBag[productId];
      return nextBag;
    });
  }

  function clearFilters() {
    updateFilters({ q: '', category: '' });
  }

  return {
    addToBag,
    bagCount,
    bagItems,
    bagMessage,
    changeQuantity,
    clearFilters,
    closeBag: () => setIsBagOpen(false),
    filteredProducts,
    isBagOpen,
    openBag: () => setIsBagOpen(true),
    query,
    removeFromBag: (productId: string) => changeQuantity(productId, 0),
    selectedCategory,
    setCategory: (category: PhoneCategory) =>
      updateFilters({ category: category === 'all' ? '' : category }),
    setQuery: (value: string) => updateFilters({ q: value }),
  };
}
