import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Check, GitCompareArrows } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { AccountPage } from './components/AccountPage';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { CartDrawer } from './components/CartDrawer';
import { CollectionsPage } from './components/CollectionsPage';
import { CompareModal } from './components/CompareModal';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { InitialBrandLoader } from './components/InitialBrandLoader';
import { JournalPage } from './components/JournalPage';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SearchModal } from './components/SearchModal';
import { ShopPage } from './components/ShopPage';
import { SkinTypePage } from './components/SkinTypePage';
import { TrackOrderPage } from './components/TrackOrderPage';
import { WishlistDrawer } from './components/WishlistDrawer';
import { INITIAL_DEMO_ORDERS, ORDER_STAGES, PRODUCTS } from './data/catalog';
import type {
  CartItem,
  DemoOrder,
  JournalArticle,
  PageRoute,
  Product,
  ProductCategory,
  SkinType,
} from './types';

const CART_STORAGE_KEY = 'elora_skin_cart_v2';
const WISHLIST_STORAGE_KEY = 'elora_skin_wishlist_v2';
const RECENT_STORAGE_KEY = 'elora_skin_recent_v2';
const ORDERS_STORAGE_KEY = 'elora_skin_orders_v2';
const SKIN_PREF_STORAGE_KEY = 'elora_skin_pref_v2';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [showInitialLoader, setShowInitialLoader] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProductCategory
  >('All');
  const [selectedSkinType, setSelectedSkinType] = useState<'All' | SkinType>(
    'All'
  );
  const [shopSearchQuery, setShopSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStoredJson<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStoredJson<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    readStoredJson<string[]>(RECENT_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<DemoOrder[]>(() =>
    readStoredJson<DemoOrder[]>(ORDERS_STORAGE_KEY, INITIAL_DEMO_ORDERS)
  );
  const [preferredSkinType, setPreferredSkinType] = useState<SkinType>(() =>
    readStoredJson<SkinType>(SKIN_PREF_STORAGE_KEY, 'Normal Skin')
  );

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const [pdpProduct, setPdpProduct] = useState<Product>(PRODUCTS[0]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'bag' | 'checkout'>(
    'bag'
  );
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [trackPrefillId, setTrackPrefillId] = useState('');
  const [trackPrefillEmail, setTrackPrefillEmail] = useState('');

  useEffect(() => {
    const t = window.setTimeout(() => setShowInitialLoader(false), 620);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore
    }
  }, [recentIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SKIN_PREF_STORAGE_KEY,
        JSON.stringify(preferredSkinType)
      );
    } catch {
      // Ignore
    }
  }, [preferredSkinType]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const navigateTo = (page: PageRoute) => {
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setIsPageLoading(true);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    window.setTimeout(() => setIsPageLoading(false), 300);
  };

  const recordRecentlyViewed = (productId: string) => {
    setRecentIds((prev) => [
      productId,
      ...prev.filter((id) => id !== productId),
    ].slice(0, 8));
  };

  const handleOpenProductPage = (product: Product) => {
    setPdpProduct(product);
    recordRecentlyViewed(product.id);
    navigateTo('product');
  };

  const handleOpenQuickView = (product: Product) => {
    recordRecentlyViewed(product.id);
    setQuickViewProduct(product);
  };

  const handleSelectCollection = (cat: 'All' | ProductCategory) => {
    setSelectedCategory(cat);
    setSelectedSkinType('All');
    setShopSearchQuery('');
    navigateTo('shop');
  };

  const handleBrowseSkinTypeInShop = (st: SkinType) => {
    setSelectedSkinType(st);
    setSelectedCategory('All');
    setShopSearchQuery('');
    navigateTo('shop');
  };

  const handleSearchInShop = (query: string) => {
    setSelectedCategory('All');
    setSelectedSkinType('All');
    setShopSearchQuery(query);
    navigateTo('shop');
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    if (!product.inStock) {
      showToast('This item is currently on seasonal waitlist');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId: product.id, quantity }];
    });
    showToast(`Added ${product.name} to your bag`);
  };

  const handleAddMultipleToCart = (products: Product[], label?: string) => {
    const available = products.filter((p) => p.inStock);
    if (available.length === 0) return;

    setCart((prev) => {
      const next = [...prev];
      for (const prod of available) {
        const idx = next.findIndex((i) => i.productId === prod.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ productId: prod.id, quantity: 1 });
        }
      }
      return next;
    });
    showToast(label ?? `Added ${available.length} formulations to your bag`);
  };

  const handleBuyNowDemo = (product: Product, quantity = 1) => {
    if (!product.inStock) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId: product.id, quantity }];
    });
    setCartInitialStep('checkout');
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from saved rituals');
        return prev.filter((id) => id !== productId);
      }
      showToast('Saved to wishlist');
      return [...prev, productId];
    });
  };

  const handleToggleCompare = (product: Product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 formulations at a time');
        return prev;
      }
      showToast(`Added ${product.name} to comparison`);
      return [...prev, product.id];
    });
  };

  const handleCreateDemoOrder = (newOrder: DemoOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleTrackOrder = (orderId: string, email: string) => {
    setTrackPrefillId(orderId);
    setTrackPrefillEmail(email);
    navigateTo('track-order');
  };

  const handleAdvanceDemoStage = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === orderId
          ? {
              ...o,
              currentStageIndex: Math.min(
                ORDER_STAGES.length - 1,
                o.currentStageIndex + 1
              ),
            }
          : o
      )
    );
    showToast('Simulated next delivery stage');
  };

  const recentlyViewedProducts = useMemo(
    () =>
      recentIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [recentIds]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221F1D]">
        <InitialBrandLoader visible={showInitialLoader} />

        {/* Subtle top loading bar on route transition */}
        <AnimatePresence>
          {isPageLoading && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 left-0 right-0 h-[2px] bg-[#B6945A] origin-left z-50"
            />
          )}
        </AnimatePresence>

        <Navbar
          currentPage={currentPage}
          onNavigate={navigateTo}
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenCart={() => {
            setCartInitialStep('bag');
            setIsCartOpen(true);
          }}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPage}-${currentPage === 'product' ? pdpProduct.id : ''}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <HomePage
                  wishlistIds={wishlistIds}
                  compareIds={compareIds}
                  recentlyViewedProducts={recentlyViewedProducts}
                  onNavigate={navigateTo}
                  onSelectCollection={handleSelectCollection}
                  onSelectSkinType={handleBrowseSkinTypeInShop}
                  onExploreIngredient={handleSearchInShop}
                  onSelectProduct={handleOpenProductPage}
                  onQuickView={handleOpenQuickView}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onAddMultipleToCart={handleAddMultipleToCart}
                  onToggleWishlist={handleToggleWishlist}
                  onToggleCompare={handleToggleCompare}
                  onReadArticle={setActiveArticle}
                />
              )}

              {currentPage === 'shop' && (
                <ShopPage
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  selectedSkinType={selectedSkinType}
                  onSelectSkinType={setSelectedSkinType}
                  searchQuery={shopSearchQuery}
                  onSearchChange={setShopSearchQuery}
                  wishlistIds={wishlistIds}
                  compareIds={compareIds}
                  recentlyViewedProducts={recentlyViewedProducts}
                  onSelectProduct={handleOpenProductPage}
                  onQuickView={handleOpenQuickView}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onToggleWishlist={handleToggleWishlist}
                  onToggleCompare={handleToggleCompare}
                  onOpenCompareModal={() => setIsCompareOpen(true)}
                />
              )}

              {currentPage === 'collections' && (
                <CollectionsPage
                  onSelectCollectionCategory={handleSelectCollection}
                  onSelectProduct={handleOpenProductPage}
                  onAddGiftSetToCart={(prods, title) =>
                    handleAddMultipleToCart(
                      prods,
                      `Added ${title} items to bag`
                    )
                  }
                />
              )}

              {currentPage === 'skin-type' && (
                <SkinTypePage
                  initialSkinType={selectedSkinType}
                  wishlistIds={wishlistIds}
                  compareIds={compareIds}
                  onSelectProduct={handleOpenProductPage}
                  onQuickView={handleOpenQuickView}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onToggleWishlist={handleToggleWishlist}
                  onToggleCompare={handleToggleCompare}
                  onBrowseInShop={handleBrowseSkinTypeInShop}
                />
              )}

              {currentPage === 'about' && (
                <AboutPage onExploreShop={() => navigateTo('shop')} />
              )}

              {currentPage === 'journal' && (
                <JournalPage onReadArticle={setActiveArticle} />
              )}

              {currentPage === 'contact' && <ContactPage />}

              {currentPage === 'track-order' && (
                <TrackOrderPage
                  orders={orders}
                  initialOrderId={trackPrefillId}
                  initialEmail={trackPrefillEmail}
                  onAdvanceDemoStage={handleAdvanceDemoStage}
                />
              )}

              {currentPage === 'account' && (
                <AccountPage
                  orders={orders}
                  wishlistCount={wishlistIds.length}
                  preferredSkinType={preferredSkinType}
                  onChangePreferredSkinType={setPreferredSkinType}
                  onOpenWishlist={() => setIsWishlistOpen(true)}
                  onTrackOrder={handleTrackOrder}
                />
              )}

              {currentPage === 'product' && (
                <ProductDetailPage
                  product={pdpProduct}
                  isWishlisted={wishlistIds.includes(pdpProduct.id)}
                  isCompared={compareIds.includes(pdpProduct.id)}
                  wishlistIds={wishlistIds}
                  compareIds={compareIds}
                  recentlyViewedProducts={recentlyViewedProducts}
                  onBackToShop={() => navigateTo('shop')}
                  onSelectProduct={handleOpenProductPage}
                  onQuickView={handleOpenQuickView}
                  onAddToCart={handleAddToCart}
                  onBuyNowDemo={handleBuyNowDemo}
                  onToggleWishlist={handleToggleWishlist}
                  onToggleCompare={handleToggleCompare}
                  onBrowseSkinType={handleBrowseSkinTypeInShop}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />

        {/* Quick View Modal */}
        <ProductDetailModal
          product={quickViewProduct}
          isWishlisted={
            quickViewProduct
              ? wishlistIds.includes(quickViewProduct.id)
              : false
          }
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onOpenFullPage={handleOpenProductPage}
        />

        {/* Side-by-Side Comparison Modal */}
        <CompareModal
          isOpen={isCompareOpen}
          compareIds={compareIds}
          onClose={() => setIsCompareOpen(false)}
          onRemoveCompare={(id) =>
            setCompareIds((prev) => prev.filter((item) => item !== id))
          }
          onClearCompare={() => setCompareIds([])}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onSelectProduct={handleOpenProductPage}
        />

        {/* Editorial Essay Reader */}
        <ArticleReaderModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
          onExploreShop={() => navigateTo('shop')}
        />

        {/* Shopping Bag & Demo Checkout */}
        <CartDrawer
          isOpen={isCartOpen}
          initialStep={cartInitialStep}
          onClose={() => {
            setIsCartOpen(false);
            setCartInitialStep('bag');
          }}
          items={cart}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onCreateDemoOrder={handleCreateDemoOrder}
          onTrackCreatedOrder={handleTrackOrder}
          onBrowseShop={() => navigateTo('shop')}
        />

        {/* Wishlist Drawer */}
        <WishlistDrawer
          isOpen={isWishlistOpen}
          onClose={() => setIsWishlistOpen(false)}
          wishlistIds={wishlistIds}
          onRemoveWishlist={handleToggleWishlist}
          onMoveToCart={(product) => {
            handleAddToCart(product, 1);
            setIsWishlistOpen(false);
            setCartInitialStep('bag');
            setIsCartOpen(true);
          }}
          onSelectProduct={handleOpenProductPage}
        />

        {/* Global Search Modal */}
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectProduct={handleOpenProductPage}
          onSearchInShop={handleSearchInShop}
        />

        {/* Floating Compare Tray Pill when >= 1 item is selected */}
        <AnimatePresence>
          {compareIds.length > 0 && !isCompareOpen && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={() => setIsCompareOpen(true)}
              className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-3 bg-[#5E6D5B] text-white text-xs font-medium tracking-wide shadow-lg hover:bg-[#495746] transition-colors cursor-pointer"
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>Compare Formulations ({compareIds.length}/3)</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Polite Feedback Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium tracking-wide shadow-lg border border-[#3A342F]"
            >
              <Check className="w-4 h-4 text-[#B6945A]" strokeWidth={2} />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
