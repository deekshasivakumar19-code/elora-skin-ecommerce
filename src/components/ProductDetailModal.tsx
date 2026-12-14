import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Heart, Minus, Plus, Star, X } from 'lucide-react';
import type { Product } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenFullPage: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onOpenFullPage,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  const handleAdd = () => {
    if (!product || !product.inStock) return;
    onAddToCart(product, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1D1916]/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl bg-[#FAF7F2] border border-[#E2D9CC] shadow-2xl overflow-hidden my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#FAF7F2]/90 text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 bg-[#EFE9E0] min-h-[280px] lg:min-h-[480px]">
                <ProductArtwork
                  imageUrl={product.imageUrl}
                  imageCrop={product.imageCrop}
                  name={product.name}
                  className="w-full h-full"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5C554E] tracking-[0.12em] uppercase mb-2">
                    <span>
                      {product.category} · {product.volume}
                    </span>
                    <span className="inline-flex items-center gap-1 normal-case tracking-normal">
                      <Star className="w-3.5 h-3.5 fill-[#B6945A] text-[#B6945A]" />
                      <span className="tabular-nums">
                        {product.sampleRating.toFixed(1)} (Demo)
                      </span>
                    </span>
                  </div>

                  <h2
                    id="pdp-modal-title"
                    className="font-serif text-3xl font-normal text-[#221F1D] leading-tight mb-1.5"
                  >
                    {product.name}
                  </h2>

                  <p className="text-sm text-[#5C554E] mb-4">
                    {product.subtitle}
                  </p>

                  <p className="text-xl font-medium text-[#221F1D] tabular-nums pb-4 border-b border-[#E2D9CC] mb-4">
                    {formatInr(product.priceInr)}
                  </p>

                  <p className="text-sm text-[#3F3A35] leading-relaxed mb-5">
                    {product.description}
                  </p>

                  <div className="space-y-3 text-sm mb-6">
                    <div>
                      <p className="text-[11px] tracking-[0.1em] uppercase text-[#5C554E] mb-1">
                        Key Botanicals
                      </p>
                      <p className="text-[#221F1D]">
                        {product.ingredients.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] tracking-[0.1em] uppercase text-[#5C554E] mb-1">
                        Skin Type Compatibility
                      </p>
                      <p className="text-[#221F1D]">
                        {product.skinTypes.join(', ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2D9CC] space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-[#D4C9B9] bg-[#F3EDE3] h-11">
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity((prev) => Math.max(1, prev - 1))
                        }
                        aria-label="Decrease quantity"
                        className="w-10 h-full flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-sm font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((prev) => prev + 1)}
                        aria-label="Increase quantity"
                        className="w-10 h-full flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={handleAdd}
                      className={`flex-1 h-11 px-5 text-sm font-medium tracking-wide flex items-center justify-center gap-2 transition-colors duration-150 ${
                        !product.inStock
                          ? 'bg-[#EAE1D5] text-[#665F58] cursor-not-allowed'
                          : addedFeedback
                            ? 'bg-[#5E6D5B] text-white cursor-pointer'
                            : 'bg-[#221F1D] text-[#FAF7F2] hover:bg-[#3A3532] cursor-pointer'
                      }`}
                    >
                      {!product.inStock ? (
                        <span>Waitlist Only</span>
                      ) : addedFeedback ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <span>
                          Add to Bag — {formatInr(product.priceInr * quantity)}
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? 'Remove from wishlist'
                          : 'Save to wishlist'
                      }
                      className="w-11 h-11 flex items-center justify-center border border-[#D4C9B9] bg-[#FAF7F2] hover:bg-[#F3EDE3] transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isWishlisted
                            ? 'fill-[#B6945A] text-[#B6945A]'
                            : 'text-[#221F1D]'
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenFullPage(product);
                    }}
                    className="w-full py-2 text-xs font-medium text-[#5C554E] hover:text-[#221F1D] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Open Full Product Page &amp; Ritual Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
