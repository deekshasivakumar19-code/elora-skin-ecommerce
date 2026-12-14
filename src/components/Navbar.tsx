import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Heart,
  Menu,
  PackageSearch,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import type { PageRoute } from '../types';
import { BrandLogo } from './BrandMark';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'collections', label: 'Collections' },
  { id: 'skin-type', label: 'Skin Type' },
  { id: 'about', label: 'About' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/94 backdrop-blur-md border-b border-[#E2D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Custom Brand Logo with E Monogram */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          aria-label="ÉLORA SKIN Home"
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D5B] shrink-0"
        >
          <BrandLogo variant="dark" size="sm" />
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-2 text-[13px] xl:text-sm tracking-[0.02em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6D5B] ${
                  isActive
                    ? 'text-[#221F1D] font-medium'
                    : 'text-[#5C554E] hover:text-[#221F1D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#221F1D]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Wishlist, Bag, My Account */}
        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5]/65 rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5]/65 rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-medium tabular-nums bg-[#B6945A] text-white rounded-full">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative h-9 sm:h-10 px-2 sm:px-2.5 flex items-center gap-1.5 text-[#221F1D] hover:bg-[#EAE1D5]/65 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
            <span className="text-xs font-medium tracking-wide tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('account')}
            aria-label="My Account"
            className={`hidden sm:flex h-9 sm:h-10 px-2.5 items-center gap-1.5 text-xs font-medium tracking-wide rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B] ${
              currentPage === 'account' || currentPage === 'track-order'
                ? 'bg-[#EAE1D5] text-[#221F1D]'
                : 'text-[#221F1D] hover:bg-[#EAE1D5]/65'
            }`}
          >
            <User className="w-[17px] h-[17px]" strokeWidth={1.6} />
            <span className="hidden xl:inline">My Account</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5]/65 rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.6} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#E2D9CC] bg-[#FAF7F2] px-6 py-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col divide-y divide-[#E2D9CC]/70">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`min-h-[44px] flex items-center justify-between text-left text-base transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#221F1D] font-medium'
                        : 'text-[#5C554E]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs text-[#B6945A] tracking-wider">
                        Current
                      </span>
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleLinkClick('account')}
                className="min-h-[44px] flex items-center justify-between text-left text-base text-[#221F1D] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <User className="w-4 h-4" strokeWidth={1.6} />
                  <span>My Account</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('track-order')}
                className="min-h-[44px] flex items-center justify-between text-left text-base text-[#221F1D] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <PackageSearch className="w-4 h-4" strokeWidth={1.6} />
                  <span>Track Order (Demo)</span>
                </span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
