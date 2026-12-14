import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  GitCompareArrows,
  Heart,
  Minus,
  Plus,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { Product, SkinType } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  product: Product;
  isWishlisted: boolean;
  isCompared: boolean;
  wishlistIds: string[];
  compareIds: string[];
  recentlyViewedProducts: Product[];
  onBackToShop: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNowDemo: (product: Product, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (product: Product) => void;
  onBrowseSkinType: (st: SkinType) => void;
}

export function ProductDetailPage({
  product,
  isWishlisted,
  isCompared,
  wishlistIds,
  compareIds,
  recentlyViewedProducts,
  onBackToShop,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onBuyNowDemo,
  onToggleWishlist,
  onToggleCompare,
  onBrowseSkinType,
}: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
  }, [product.id]);

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category ||
        p.collectionId === product.collectionId)
  ).slice(0, 3);

  const otherRecentlyViewed = recentlyViewedProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    if (!product.inStock) return;
    onAddToCart(product, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#E2D9CC] pb-4">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#5C554E] hover:text-[#221F1D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shop</span>
          </button>

          <p className="text-xs text-[#5C554E] hidden sm:block">
            Shop / {product.category} / {product.name}
          </p>
        </div>

        {/* Main Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
          {/* Left: Large Product Photography / Artwork */}
          <motion.div
            key={product.id}
            initial={{ opacity: 0.7, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:sticky lg:top-24"
          >
            <div className="aspect-[4/3] w-full bg-[#EFE9E0] border border-[#E2D9CC] overflow-hidden group">
              <ProductArtwork
                imageUrl={product.imageUrl}
                imageCrop={product.imageCrop}
                name={product.name}
                className="w-full h-full"
                imageClassName="group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Right: Editorial Details & Purchase Module */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <span className="text-xs tracking-[0.14em] uppercase text-[#5C554E]">
                  {product.category} · {product.volume}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#5C554E] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#B6945A] text-[#B6945A]" />
                  <span>
                    {product.sampleRating.toFixed(1)} ({product.sampleReviewCount}{' '}
                    sample reviews)
                  </span>
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#221F1D] leading-[1.12] mb-2">
                {product.name}
              </h1>

              <p className="text-base text-[#5C554E] mb-4">{product.subtitle}</p>

              <div className="flex items-center justify-between py-4 border-y border-[#E2D9CC]">
                <span className="text-2xl font-medium text-[#221F1D] tabular-nums">
                  {formatInr(product.priceInr)}
                </span>
                <span
                  className={`text-xs tracking-wide uppercase font-medium ${
                    product.inStock ? 'text-[#495746]' : 'text-[#8C5B4A]'
                  }`}
                >
                  {product.inStock
                    ? 'Available · Ready to Dispatch (Demo)'
                    : 'Seasonal Waitlist'}
                </span>
              </div>
            </div>

            <p className="text-base text-[#3F3A35] leading-relaxed">
              {product.description}
            </p>

            {/* Purchase Controls */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center border border-[#D4C9B9] bg-[#F3EDE3] h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-11 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleAdd}
                  className={`flex-1 min-w-[180px] h-12 px-6 text-sm font-medium tracking-wide flex items-center justify-center gap-2 transition-colors ${
                    !product.inStock
                      ? 'bg-[#EAE1D5] text-[#665F58] cursor-not-allowed'
                      : addedFeedback
                        ? 'bg-[#5E6D5B] text-white cursor-pointer'
                        : 'bg-[#221F1D] text-[#FAF7F2] hover:bg-[#3A3532] cursor-pointer'
                  }`}
                >
                  {!product.inStock ? (
                    <span>Currently on Waitlist</span>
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
                    isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                  }
                  className="w-12 h-12 flex items-center justify-center border border-[#D4C9B9] bg-[#FAF7F2] hover:bg-[#F3EDE3] transition-colors cursor-pointer"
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

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => onBuyNowDemo(product, quantity)}
                  className={`flex-1 h-11 px-6 border text-xs font-medium tracking-wider uppercase transition-colors ${
                    !product.inStock
                      ? 'border-[#DFD3C3] text-[#7A7268] cursor-not-allowed'
                      : 'border-[#221F1D] text-[#221F1D] hover:bg-[#221F1D] hover:text-[#FAF7F2] cursor-pointer'
                  }`}
                >
                  Buy Now (Demo Checkout)
                </button>

                <button
                  type="button"
                  onClick={() => onToggleCompare(product)}
                  className={`h-11 px-4 border text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isCompared
                      ? 'border-[#5E6D5B] bg-[#5E6D5B] text-white'
                      : 'border-[#D4C9B9] text-[#221F1D] hover:bg-[#F3EDE3]'
                  }`}
                >
                  <GitCompareArrows className="w-4 h-4" />
                  <span>{isCompared ? 'In Comparison' : 'Compare'}</span>
                </button>
              </div>
            </div>

            {/* Structured Botanical & Usage Information */}
            <div className="pt-6 border-t border-[#E2D9CC] divide-y divide-[#E2D9CC] text-sm">
              <div className="py-4">
                <p className="text-xs tracking-[0.12em] uppercase text-[#5C554E] mb-1.5">
                  Ingredient List
                </p>
                <p className="text-[#221F1D]">
                  {product.ingredients.join(' · ')}
                </p>
              </div>

              <div className="py-4">
                <p className="text-xs tracking-[0.12em] uppercase text-[#5C554E] mb-2">
                  Skin Type Compatibility (General Browsing Guidance)
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.skinTypes.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onBrowseSkinType(st)}
                      className="text-xs text-[#221F1D] underline underline-offset-4 decoration-[#B6945A] hover:text-[#5E6D5B] cursor-pointer"
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-4">
                <p className="text-xs tracking-[0.12em] uppercase text-[#5C554E] mb-1.5">
                  Usage &amp; Ritual Application
                </p>
                <p className="text-[#3F3A35] leading-relaxed">
                  {product.ritualStep}
                </p>
              </div>

              <div className="py-4">
                <p className="text-xs tracking-[0.12em] uppercase text-[#5C554E] mb-1.5">
                  Texture &amp; Skin Feel
                </p>
                <p className="text-[#221F1D]">{product.skinFeel}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 border-t border-[#E2D9CC] mb-14">
            <div className="mb-8">
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-1">
                Complementary Care
              </p>
              <h2 className="font-serif text-3xl font-normal text-[#221F1D]">
                Related Formulations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  isWishlisted={wishlistIds.includes(rel.id)}
                  isCompared={compareIds.includes(rel.id)}
                  onSelectProduct={onSelectProduct}
                  onQuickView={onQuickView}
                  onAddToCart={(p) => onAddToCart(p, 1)}
                  onToggleWishlist={onToggleWishlist}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed Products */}
        {otherRecentlyViewed.length > 0 && (
          <div className="pt-12 border-t border-[#E2D9CC]">
            <div className="mb-8">
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-1">
                Session History
              </p>
              <h2 className="font-serif text-3xl font-normal text-[#221F1D]">
                Recently Viewed
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherRecentlyViewed.map((recent) => (
                <ProductCard
                  key={`pdp-recent-${recent.id}`}
                  product={recent}
                  isWishlisted={wishlistIds.includes(recent.id)}
                  isCompared={compareIds.includes(recent.id)}
                  onSelectProduct={onSelectProduct}
                  onQuickView={onQuickView}
                  onAddToCart={(p) => onAddToCart(p, 1)}
                  onToggleWishlist={onToggleWishlist}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
