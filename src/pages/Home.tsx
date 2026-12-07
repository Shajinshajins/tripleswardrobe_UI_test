import { useEffect, useMemo, useState } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import type { Product } from '@/lib/products';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { Drawer } from '@/components/Drawer';
import { CartLines } from '@/components/CartLines';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatINR, buildWhatsAppLink, buildOrderMessage } from '@/lib/whatsapp';

type CategoryFilter = 'all' | 'jewelry' | 'clothing';

interface HomeProps {
  products: Product[];
  source: 'sheet' | 'local';
}

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]['value'];

export function Home({ products, source }: HomeProps) {
  const { items, totalQty, clear } = useCart();
  const { ids } = useWishlist();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [subCategory, setSubCategory] = useState('all');
  const [sort, setSort] = useState<SortValue>('featured');
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.subCategory))].sort(),
    [products]
  );

  useEffect(() => {
    if (subCategory !== 'all' && !categories.includes(subCategory)) {
      setSubCategory('all');
    }
  }, [categories, subCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (subCategory !== 'all' && p.subCategory !== subCategory) return false;
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        )
      )
        return false;
      return true;
    });
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return list;
  }, [products, query, category, subCategory, sort]);

  const cartTotal = useMemo(
    () => items.reduce((sum, it) => sum + it.product.price * it.qty, 0),
    [items]
  );

  const wishlistProducts = useMemo(
    () => products.filter((p) => ids.includes(p.id)),
    [products, ids]
  );

  const handleCheckout = () => {
    setPlacingOrder(true);
    const message = buildOrderMessage(
      items.map((it) => ({
        id: it.product.id,
        name: it.product.name,
        size: it.size,
        qty: it.qty,
      }))
    );
    window.open(buildWhatsAppLink(message), '_blank');
    setTimeout(() => {
      setPlacingOrder(false);
      clear();
      setCartOpen(false);
    }, 600);
  };

  const filtersActive = query !== '' || category !== 'all' || subCategory !== 'all' || sort !== 'featured';

  return (
    <div className="min-h-screen">
      <Header
        onCartClick={() => setCartOpen(true)}
        onWishlistClick={() => setWishlistOpen(true)}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold-400 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-gold-600 blur-3xl" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
          <p className="text-[11px] tracking-widest-xl text-gold-300 uppercase">
            Jewelry &nbsp;·&nbsp; Clothing &nbsp;·&nbsp; Curated
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-6xl">
            Timeless pieces,
            <br />
            <span className="italic text-gold-300">quietly luxurious.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base">
            A curated collection of jewelry and clothing, chosen with care.
            Find something you love and order in one tap.
          </p>
          <a
            href="#collection"
            className="mt-8 rounded-full border border-gold-400/60 px-8 py-3 text-xs tracking-widest text-gold-300 uppercase transition-all hover:bg-gold-400 hover:text-ink"
          >
            Explore Collection
          </a>
        </div>
      </section>

      {/* Search + Filters */}
      <section id="collection" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jewelry, clothing, or product ID..."
              className="w-full rounded-full border border-ink/10 bg-white py-3 pr-10 pl-11 text-sm outline-none transition-colors placeholder:text-ink-muted focus:border-gold-400"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-ink/5"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {(['all', 'jewelry', 'clothing'] as CategoryFilter[]).map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`flex-shrink-0 rounded-full border px-5 py-2 text-xs tracking-wider uppercase transition-all ${
                  category === c
                    ? 'border-ink bg-ink text-cream'
                    : 'border-ink/15 bg-white text-ink-soft hover:border-ink/40'
                }`}
              >
                {c === 'all' ? 'All' : c}
              </button>
            ))}
            <div className="relative ml-auto flex-shrink-0">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortValue)}
                aria-label="Sort products"
                className="appearance-none rounded-full border border-ink/15 bg-white py-2 pr-8 pl-4 text-xs text-ink-soft outline-none focus:border-gold-400"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-ink-muted"
              />
            </div>
          </div>

          {categories.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <SlidersHorizontal
                size={14}
                className="flex-shrink-0 text-ink-muted"
              />
              {['all', ...categories].map((sc) => (
                <button
                  key={sc}
                  onClick={() => setSubCategory(sc)}
                  className={`flex-shrink-0 rounded-full px-4 py-1.5 text-xs transition-colors ${
                    subCategory === sc
                      ? 'bg-gold-500 text-white'
                      : 'bg-white text-ink-soft ring-1 ring-ink/10 hover:ring-ink/30'
                  }`}
                >
                  {sc === 'all' ? 'Everything' : sc}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs tracking-wider text-ink-muted uppercase">
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            {filtersActive && ' found'}
          </p>
          {source === 'sheet' ? (
            <p className="text-[11px] text-ink-muted">Live from catalog sheet</p>
          ) : (
            <p className="text-[11px] text-ink-muted">Sample collection</p>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-20 text-center">
            <p className="font-serif text-2xl">Nothing found</p>
            <p className="text-sm text-ink-muted">
              Try a different search or clear your filters.
            </p>
            <button
              onClick={() => {
                setQuery('');
                setCategory('all');
                setSubCategory('all');
                setSort('featured');
              }}
              className="mt-2 rounded-full bg-ink px-6 py-2.5 text-xs tracking-wider text-cream uppercase transition-colors hover:bg-gold-700"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={setSelected} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mt-12 bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center sm:px-6">
          <span className="font-serif text-2xl tracking-[0.18em]">
            TRIPLE&nbsp;S
          </span>
          <span className="text-[10px] tracking-widest-xl text-gold-300 uppercase">
            War Board
          </span>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-cream/50">
            Orders are confirmed on WhatsApp. Payment and delivery arranged
            directly with our team.
          </p>
          <a
            href={buildWhatsAppLink('Hello Triple S War Board!')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-full border border-cream/20 px-6 py-2 text-xs tracking-wider uppercase transition-colors hover:border-gold-300 hover:text-gold-300"
          >
            Contact Us
          </a>
          <p className="mt-4 text-[11px] text-cream/30">
            © {new Date().getFullYear()} Triple S War Board
          </p>
        </div>
      </footer>

      {/* Product detail */}
      <ProductModal product={selected} onClose={() => setSelected(null)} />

      {/* Cart drawer */}
      {cartOpen && (
        <Drawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          title={`Cart (${totalQty})`}
          footer={
            items.length > 0 ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-muted">Total</span>
                  <span className="text-lg font-medium">
                    {formatINR(cartTotal)}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={placingOrder}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm tracking-wide text-white uppercase transition-all hover:brightness-95 disabled:opacity-60"
                >
                  {placingOrder ? 'Opening WhatsApp...' : 'Checkout on WhatsApp'}
                </button>
                <button
                  onClick={clear}
                  className="text-xs text-ink-muted transition-colors hover:text-red-600"
                >
                  Clear cart
                </button>
              </div>
            ) : null
          }
        >
          <CartLines items={items} />
        </Drawer>
      )}

      {/* Wishlist drawer */}
      {wishlistOpen && (
        <WishlistDrawer
          products={products}
          onClose={() => setWishlistOpen(false)}
          onOpenProduct={setSelected}
        />
      )}
    </div>
  );
}
