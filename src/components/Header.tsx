import { ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface HeaderProps {
  onCartClick: () => void;
  onWishlistClick: () => void;
}

export function Header({ onCartClick, onWishlistClick }: HeaderProps) {
  const { totalQty } = useCart();
  const { ids } = useWishlist();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="/" className="flex flex-col items-center sm:items-start">
          <span className="font-serif text-xl leading-none tracking-[0.18em] sm:text-2xl">
            TRIPLE&nbsp;S
          </span>
          <span className="mt-0.5 text-[9px] tracking-widest-xl text-gold-600 uppercase sm:text-[10px]">
            War Board
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={onWishlistClick}
            aria-label="Wishlist"
            className="relative rounded-full p-2.5 transition-colors hover:bg-ink/5"
          >
            <Heart size={20} className="text-ink-soft" />
            {ids.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-medium text-white">
                {ids.length}
              </span>
            )}
          </button>
          <button
            onClick={onCartClick}
            aria-label="Cart"
            className="relative rounded-full p-2.5 transition-colors hover:bg-ink/5"
          >
            <ShoppingBag size={20} className="text-ink-soft" />
            {totalQty > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-medium text-white">
                {totalQty}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
