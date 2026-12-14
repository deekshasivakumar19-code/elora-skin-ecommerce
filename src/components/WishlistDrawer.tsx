import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  onRemoveWishlist,
  onMoveToCart,
  onSelectProduct,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Wishlist"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1D1916]/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full border-l border-[#E2D9CC] flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-[#E2D9CC] flex items-center justify-between">
              <h2 className="font-serif text-2xl font-normal text-[#221F1D]">
                Saved Rituals ({savedProducts.length})
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="w-9 h-9 flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart
                    className="w-10 h-10 text-[#B6945A] mb-4"
                    strokeWidth={1.2}
                  />
                  <p className="font-serif text-2xl text-[#221F1D] mb-2">
                    Your wishlist is quiet.
                  </p>
                  <p className="text-sm text-[#5C554E] max-w-xs">
                    Tap the heart icon on any formulation to keep track of items
                    for your next skincare ritual.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E2D9CC]">
                  {savedProducts.map((product) => (
                    <li key={product.id} className="py-5 first:pt-0">
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectProduct(product);
                          }}
                          className="w-20 h-20 shrink-0 border border-[#E2D9CC] bg-[#EFE9E0] cursor-pointer"
                        >
                          <ProductArtwork
                            imageUrl={product.imageUrl}
                            imageCrop={product.imageCrop}
                            name={product.name}
                            className="w-full h-full"
                          />
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[11px] uppercase tracking-wider text-[#5C554E]">
                                {product.category} · {product.volume}
                              </p>
                              <h3 className="font-serif text-lg text-[#221F1D] leading-snug">
                                {product.name}
                              </h3>
                              <p className="text-sm font-medium text-[#221F1D] tabular-nums mt-1">
                                {formatInr(product.priceInr)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveWishlist(product.id)}
                              aria-label={`Remove ${product.name} from wishlist`}
                              className="text-[#7A7268] hover:text-[#221F1D] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                            </button>
                          </div>

                          <button
                            type="button"
                            disabled={!product.inStock}
                            onClick={() => onMoveToCart(product)}
                            className={`mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                              product.inStock
                                ? 'bg-[#221F1D] text-[#FAF7F2] hover:bg-[#3A3532] cursor-pointer'
                                : 'bg-[#EAE1D5] text-[#665F58] cursor-not-allowed'
                            }`}
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>
                              {product.inStock ? 'Add to Bag' : 'Waitlist Only'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
