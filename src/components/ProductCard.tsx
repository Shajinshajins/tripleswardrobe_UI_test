import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/products';
import { formatINR } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onOpen: (product: Product) => void;
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const { add } = useCart();
  const { isWished, toggle } = useWishlist();
  const wished = isWished(product.id);
  const soldOut = product.stock === 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-ink/5 transition-all duration-300 hover:shadow-lg hover:ring-gold-300/60">
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-dark">
        <button
          onClick={() => onOpen(product)}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>
        <button
          onClick={() => toggle(product.id)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 rounded-full p-2 shadow-sm backdrop-blur transition-all ${
            wished
              ? 'bg-gold-400 text-white'
              : 'bg-white/80 text-ink-soft hover:bg-white'
          }`}
        >
          <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
        </button>
        {soldOut && (
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] tracking-wider text-cream uppercase">
            Sold out
          </span>
        )}
        {!soldOut && product.originalPrice && product.originalPrice > product.price && (
          <span className="absolute bottom-3 left-3 rounded-full bg-gold-500 px-3 py-1 text-[11px] tracking-wider text-white uppercase">
            Offer
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[11px] tracking-widest text-gold-600 uppercase">
          {product.subCategory}
        </p>
        <button
          onClick={() => onOpen(product)}
          className="text-left font-serif text-lg leading-snug transition-colors hover:text-gold-700"
        >
          {product.name}
        </button>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-medium">{formatINR(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-ink-muted line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() => add(product)}
            disabled={soldOut}
            aria-label={`Add ${product.name} to cart`}
            className="rounded-full bg-ink p-2.5 text-cream transition-all hover:bg-gold-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
