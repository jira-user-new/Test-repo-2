import type { Phone } from '@/lib/products';
import { formatPrice } from '@/lib/products';

type ShoppingBagItemProps = {
  product: Phone;
  quantity: number;
  onChangeQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};

export function ShoppingBagItem({
  product,
  quantity,
  onChangeQuantity,
  onRemove,
}: ShoppingBagItemProps) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-4 py-5">
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-muted-foreground mt-1 text-sm">
          {product.storage} · {formatPrice(product.price)} each
        </p>
        <button
          className={
            'text-primary focus-visible:outline-ring mt-2 min-h-11 text-sm ' +
            'font-medium underline-offset-4 hover:underline focus-visible:outline-2 ' +
            'focus-visible:outline-offset-2'
          }
          onClick={() => onRemove(product.id)}
          type="button"
        >
          Remove
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button
          aria-label={`Decrease quantity of ${product.name}`}
          className={
            'rounded-control border-border hover:bg-muted focus-visible:outline-ring ' +
            'min-h-11 min-w-11 border text-lg transition-colors focus-visible:outline-2 ' +
            'focus-visible:outline-offset-2'
          }
          onClick={() => onChangeQuantity(product.id, quantity - 1)}
          type="button"
        >
          −
        </button>
        <span aria-live="polite" className="min-w-8 text-center tabular-nums">
          {quantity}
        </span>
        <button
          aria-label={`Increase quantity of ${product.name}`}
          className={
            'rounded-control border-border hover:bg-muted focus-visible:outline-ring ' +
            'min-h-11 min-w-11 border text-lg transition-colors focus-visible:outline-2 ' +
            'focus-visible:outline-offset-2'
          }
          onClick={() => onChangeQuantity(product.id, quantity + 1)}
          type="button"
        >
          +
        </button>
      </div>
    </li>
  );
}
