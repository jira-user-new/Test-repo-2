'use client';

import { useEffect, useRef } from 'react';
import type { Phone } from '@/lib/products';
import { formatPrice } from '@/lib/products';
import { ShoppingBagItem } from '@/components/shopping-bag-item';

type BagItem = { product: Phone; quantity: number };

type ShoppingBagDialogProps = {
  items: BagItem[];
  open: boolean;
  onClose: () => void;
  onChangeQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};

export function ShoppingBagDialog({
  items,
  open,
  onClose,
  onChangeQuantity,
  onRemove,
}: ShoppingBagDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      aria-labelledby="bag-title"
      className={
        'bg-card text-card-foreground backdrop:bg-foreground/30 fixed ' +
        'inset-y-0 right-0 m-0 h-dvh max-h-none w-full max-w-lg border-0 p-0 shadow-xl'
      }
      onClose={onClose}
      ref={dialogRef}
    >
      <div className="flex h-full flex-col">
        <header className="border-border flex items-start justify-between gap-4 border-b p-6">
          <div>
            <h2 className="text-2xl font-semibold" id="bag-title">
              Your bag
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Review your selected phones.
            </p>
          </div>
          <button
            aria-label="Close shopping bag"
            className={
              'rounded-control border-border hover:bg-muted focus-visible:outline-ring ' +
              'min-h-11 min-w-11 border px-3 transition-colors focus-visible:outline-2 ' +
              'focus-visible:outline-offset-2'
            }
            onClick={() => dialogRef.current?.close()}
            type="button"
          >
            Close
          </button>
        </header>
        {items.length === 0 ? (
          <div className="grid flex-1 content-center justify-items-center gap-3 p-8 text-center">
            <p className="text-lg font-semibold">Your bag is empty</p>
            <p className="text-muted-foreground max-w-sm text-pretty">
              Add a phone to see it here and review your subtotal.
            </p>
            <button
              className={
                'rounded-control bg-primary text-primary-foreground focus-visible:outline-ring ' +
                'mt-3 min-h-11 px-5 font-semibold transition-colors hover:opacity-90 ' +
                'focus-visible:outline-2 focus-visible:outline-offset-2'
              }
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="divide-border flex-1 divide-y overflow-y-auto px-6">
              {items.map(({ product, quantity }) => (
                <ShoppingBagItem
                  key={product.id}
                  onChangeQuantity={onChangeQuantity}
                  onRemove={onRemove}
                  product={product}
                  quantity={quantity}
                />
              ))}
            </ul>
            <footer className="border-border border-t p-6">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-muted-foreground mt-2 text-sm">
                Taxes and delivery are not included.
              </p>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
