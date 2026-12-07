import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import type { CartItem } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { formatINR } from '@/lib/whatsapp';

export function CartLines({ items }: { items: CartItem[] }) {
  const { increment, decrement, remove } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
        <div className="rounded-full bg-cream-dark p-5">
          <ShoppingBag size={28} className="text-gold-500" />
        </div>
        <p className="font-serif text-xl">Your cart is empty</p>
        <p className="max-w-[220px] text-sm text-ink-muted">
          Browse the collection and add pieces you love.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => {
        const key = `${item.product.id}-${item.size ?? ''}`;
        return (
          <li
            key={key}
            className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-ink/5"
          >
            <img
              src={item.product.image}
              alt={item.product.name}
              className="h-24 w-20 flex-shrink-0 rounded-lg object-cover"
            />
            <div className="flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-serif text-base leading-tight">
                    {item.product.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    ID: {item.product.id}
                    {item.size ? ` · Size: ${item.size}` : ''}
                  </p>
                </div>
                <button
                  onClick={() => remove(item.product.id, item.size)}
                  aria-label={`Remove ${item.product.name}`}
                  className="rounded-full p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="mt-auto flex items-center justify-between pt-2">
                <div className="flex items-center gap-1 rounded-full border border-ink/10 px-1">
                  <button
                    onClick={() => decrement(item.product.id, item.size)}
                    aria-label="Decrease quantity"
                    className="rounded-full p-1.5 transition-colors hover:bg-ink/5"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-[20px] text-center text-sm font-medium">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => increment(item.product.id, item.size)}
                    aria-label="Increase quantity"
                    className="rounded-full p-1.5 transition-colors hover:bg-ink/5"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <span className="font-medium">
                  {formatINR(item.product.price * item.qty)}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
