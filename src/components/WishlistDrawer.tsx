import { useState } from 'react';
import { Search, X, ShoppingBag, Heart, Info } from 'lucide-react';
import type { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatINR, buildWhatsAppLink } from '@/lib/whatsapp';

interface WishlistDrawerProps {
  products: Product[];
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
}

export function WishlistDrawer({
  products,
  onClose,
  onOpenProduct,
}: WishlistDrawerProps) {
  const { add } = useCart();
  const { ids, toggle } = useWishlist();
  const wishedProducts = products.filter((p) => ids.includes(p.id));
  const [query, setQuery] = useState('');

  const filtered = wishedProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        aria-label="Close wishlist"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
      />
      <div className="relative flex h-full w-full max-w-md flex-col bg-cream shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-serif text-2xl">Wishlist</h2>
          <button
            onClick={onClose}
            aria-label="Close panel"
            className="rounded-full p-2 text-ink-soft transition-colors hover:bg-ink/5"
          >
            <X size={20} />
          </button>
        </div>

        {wishedProducts.length > 0 && (
          <div className="border-b border-ink/10 px-5 py-3">
            <div className="relative">
              <Search
                size={16}
                className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search wishlist"
                className="w-full rounded-full border border-ink/10 bg-white py-2.5 pr-4 pl-9 text-sm outline-none transition-colors focus:border-gold-400"
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {wishedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <div className="rounded-full bg-cream-dark p-5">
                <Heart size={28} className="text-gold-500" />
              </div>
              <p className="font-serif text-xl">Your wishlist is empty</p>
              <p className="max-w-[220px] text-sm text-ink-muted">
                Tap the heart on any product to save it here.
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              No matches in your wishlist.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {filtered.map((product) => (
                <li
                  key={product.id}
                  className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-ink/5"
                >
                  <button
                    onClick={() => {
                      onOpenProduct(product);
                      onClose();
                    }}
                    className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-lg"
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        onClick={() => {
                          onOpenProduct(product);
                          onClose();
                        }}
                        className="text-left font-serif text-base leading-tight transition-colors hover:text-gold-700"
                      >
                        {product.name}
                      </button>
                      <button
                        onClick={() => toggle(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="rounded-full p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      ID: {product.id}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="font-medium">
                        {formatINR(product.price)}
                      </span>
                      <button
                        onClick={() => add(product)}
                        disabled={product.stock === 0}
                        aria-label={`Add ${product.name} to cart`}
                        className="rounded-full bg-ink p-2 text-cream transition-all hover:bg-gold-600 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ShoppingBag size={15} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {wishedProducts.length > 0 && (
          <div className="border-t border-ink/10 bg-cream-dark/60 px-5 py-4">
            <a
              href={buildWhatsAppLink(
                'Hello Triple S War Board! I have a question about an item in my wishlist.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm tracking-wide text-white uppercase transition-all hover:brightness-95"
            >
              Ask us on WhatsApp
            </a>
            <p className="mt-2 flex items-center justify-center gap-1 text-center text-[11px] text-ink-muted">
              <Info size={12} /> Tell us which pieces you love — we&apos;ll take
              it from there.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
