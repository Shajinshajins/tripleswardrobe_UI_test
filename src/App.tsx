import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, ShieldCheck, Loader2, AlertTriangle } from 'lucide-react';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { Home } from '@/pages/Home';
import { Admin } from '@/pages/Admin';
import { loadProducts, type Product } from '@/lib/products';

type Route = 'shop' | 'admin';

const getRoute = (): Route =>
  window.location.pathname.startsWith('/admin') ? 'admin' : 'shop';

function Loader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-cream">
      <Loader2 size={28} className="animate-spin text-gold-500" />
      <p className="font-serif text-lg tracking-wide">Triple S War Board</p>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [source, setSource] = useState<'sheet' | 'local'>('local');
  const [syncError, setSyncError] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const result = await loadProducts();
      setProducts(result.products);
      setSource(result.source);
      setSyncError(false);
    } catch {
      setSyncError(true);
      setProducts((prev) => prev ?? []);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const onPop = () => setRoute(getRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to: Route) => {
    window.history.pushState({}, '', to === 'admin' ? '/admin' : '/');
    setRoute(to);
  };

  if (route === 'admin') {
    return <Admin onDataChanged={refresh} />;
  }

  if (products === null) {
    return <Loader />;
  }

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="relative">
          {syncError && (
            <div className="flex items-center justify-center gap-2 bg-red-50 px-4 py-2 text-center text-xs text-red-700">
              <AlertTriangle size={13} />
              Couldn&apos;t refresh the catalog just now — showing the last
              loaded products.
            </div>
          )}
          <Home products={products} source={source} />
          <button
            onClick={() => navigate('admin')}
            aria-label="Back office"
            title="Back office"
            className="fixed bottom-5 left-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-ink/85 text-cream shadow-lg backdrop-blur transition-all hover:scale-105 hover:bg-ink"
          >
            <ShieldCheck size={18} />
          </button>
          {source === 'local' && (
            <button
              onClick={() => navigate('admin')}
              className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-gold-500 px-4 py-2.5 text-xs font-medium text-white shadow-lg transition-all hover:scale-105 hover:bg-gold-600"
            >
              <RefreshCw size={13} />
              Connect Google Sheet
            </button>
          )}
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
