import { useEffect, useState } from 'react';
import { X, Check, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/products';
import { formatINR, buildWhatsAppLink } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { add } = useCart();
  const { isWished, toggle } = useWishlist();
  const [size, setSize] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (product) {
      setSize(product.sizes?.[0]);
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [product]);

  if (!product) return null;

  const wished = isWished(product.id);
  const soldOut = product.stock === 0;
  const waLink = buildWhatsAppLink(
    `Hello Triple S War Board! I'm interested in this product:\n\nProduct: ${product.name}\nProduct ID: ${product.id}\nPrice: ${formatINR(product.price)}${size ? `\nSize: ${size}` : ''}\n\nPlease share more details.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
      />
      <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-cream shadow-2xl sm:rounded-2xl animate-fade-in">
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 shadow-sm transition-colors hover:bg-white"
        >
          <X size={18} />
        </button>

        <div className="grid overflow-y-auto sm:grid-cols-2">
          <div className="aspect-[3/4] bg-cream-dark sm:aspect-auto sm:h-full">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-4 p-6 sm:justify-center">
            <div>
              <p className="text-[11px] tracking-widest text-gold-600 uppercase">
                {product.category === 'jewelry' ? 'Jewelry' : 'Clothing'} ·{' '}
                {product.subCategory}
              </p>
              <h2 className="mt-1 font-serif text-3xl leading-tight">
                {product.name}
              </h2>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-medium">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-ink-muted line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>

            {product.description && (
              <p className="text-sm leading-relaxed text-ink-soft">
                {product.description}
              </p>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div>
                <p className="mb-2 text-xs tracking-wider text-ink-muted uppercase">
                  Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-[44px] rounded-lg border px-3 py-2 text-sm transition-colors ${
                        size === s
                          ? 'border-ink bg-ink text-cream'
                          : 'border-ink/15 bg-white hover:border-ink/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-ink-muted">Product ID: {product.id}</p>

            <div className="flex flex-col gap-2 pt-2">
              <a
                href={soldOut ? undefined : waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => soldOut && e.preventDefault()}
                className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide uppercase transition-all ${
                  soldOut
                    ? 'cursor-not-allowed bg-ink/10 text-ink-muted'
                    : 'bg-[#25D366] text-white hover:brightness-95'
                }`}
              >
                {soldOut ? 'Sold out' : 'Enquire on WhatsApp'}
              </a>
              <button
                onClick={() => {
                  add(product, size);
                  onClose();
                }}
                disabled={soldOut}
                className="flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm tracking-wide text-cream uppercase transition-all hover:bg-gold-700 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ShoppingBag size={16} />
                Add to Cart
              </button>
              {!soldOut && (
                <button
                  onClick={() => toggle(product.id)}
                  className="flex items-center justify-center gap-2 text-sm text-ink-muted transition-colors hover:text-gold-700"
                >
                  {wished ? (
                    <>
                      <Check size={14} /> Saved to wishlist
                    </>
                  ) : (
                    'Save to wishlist'
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
