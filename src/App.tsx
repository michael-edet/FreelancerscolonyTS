import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CartDrawer } from './components/store/CartDrawer';
import { resolveRouteFromPath } from './data/navigation';
import { AboutPage } from './pages/AboutPage';
import { CommunityPage } from './pages/CommunityPage';
import { ContactPage } from './pages/ContactPage';
import { ContentCreationPage } from './pages/ContentCreationPage';
import { EducationHubPage } from './pages/EducationHubPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServicesPage } from './pages/ServicesPage';
import { StorePage } from './pages/StorePage';
import { SupportPage } from './pages/SupportPage';
import { CartItem, RouteId, StoreProduct } from './types';

function parseLocation() {
  const full = `${window.location.pathname}${window.location.hash}`;
  const { routeId, hash } = resolveRouteFromPath(full);
  const params = new URLSearchParams(window.location.search);
  return {
    routeId,
    hash,
    serviceParam: params.get('service') || undefined,
  };
}

export default function App() {
  const [locationState, setLocationState] = useState<{
    routeId: RouteId;
    hash: string;
    serviceParam?: string;
  }>(() => parseLocation());

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const navigate = useCallback((rawTarget: string) => {
    const [pathAndSearch, hashPart = ''] = rawTarget.split('#');
    const [pathnamePart, searchPart = ''] = pathAndSearch.split('?');
    const { routeId } = resolveRouteFromPath(pathnamePart || '/');
    const search = searchPart ? `?${searchPart}` : '';
    const hash = hashPart ? `#${hashPart}` : '';
    const nextUrl = `${pathnamePart || '/'}${search}${hash}`;

    window.history.pushState(null, '', nextUrl);
    const params = new URLSearchParams(search);
    setLocationState({
      routeId,
      hash: hashPart,
      serviceParam: params.get('service') || undefined,
    });

    if (hashPart) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setLocationState(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleAddToCart = (product: StoreProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderPage = () => {
    switch (locationState.routeId) {
      case 'resources':
        return <ResourcesPage onNavigate={navigate} initialHash={locationState.hash} />;
      case 'store':
        return (
          <StorePage
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            cartCount={totalCartCount}
            onOpenCart={() => setCartOpen(true)}
          />
        );
      case 'education':
        return <EducationHubPage onNavigate={navigate} initialHash={locationState.hash} />;
      case 'content':
        return <ContentCreationPage onNavigate={navigate} initialHash={locationState.hash} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'news':
        return <NewsPage onNavigate={navigate} />;
      case 'community':
        return <CommunityPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} initialService={locationState.serviceParam} />;
      case 'support':
        return <SupportPage onNavigate={navigate} />;
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            cartCount={totalCartCount}
            onOpenCart={() => setCartOpen(true)}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F7] text-[#141413]">
      <Navbar currentRoute={locationState.routeId} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
