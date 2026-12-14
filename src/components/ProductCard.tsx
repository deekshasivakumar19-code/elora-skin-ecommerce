import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eye, GitCompareArrows, Heart, Plus, Star } from 'lucide-react';
import type { Product } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  isCompared?: boolean;
  onSelectProduct: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare?: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  isCompared = false,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-[#FAF7F2] border border-[#E2D9CC] transition-transform duration-200 hover:-translate-y-0.5"
    >
      {/* Visual Frame (4:3) */}
      <div
        onClick={() => onSelectProduct(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectProduct(product);
          }
        }}
        aria-label={`View full details for ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9E0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6D5B]"
      >
        <ProductArtwork
          imageUrl={product.imageUrl}
          imageCrop={product.imageCrop}
          name={product.name}
          className="w-full h-full"
          imageClassName="group-hover:scale-105"
        />

        {/* Quiet Single Text Marker */}
        {(product.tag || !product.inStock) && (
          <span className="absolute top-3 left-3 text-[11px] tracking-[0.1em] uppercase text-[#221F1D] bg-[#FAF7F2]/90 backdrop-blur-xs px-2.5 py-1">
            {!product.inStock ? 'Seasonal Waitlist' : product.tag}
          </span>
        )}

        {/* Top-Right Wishlist Action */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-[#FAF7F2]/90 backdrop-blur-xs text-[#221F1D] hover:bg-[#FAF7F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#B6945A] text-[#B6945A]' : 'text-[#221F1D]'
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Bottom Subtle Quick Actions on Hover / Focus */}
        {(onQuickView || onToggleCompare) && (
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
            {onQuickView && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickView(product);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF7F2]/95 text-[#221F1D] text-[11px] font-medium tracking-wide hover:bg-white transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Quick View</span>
              </button>
            )}

            {onToggleCompare && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleCompare(product);
                }}
                aria-pressed={isCompared}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium tracking-wide transition-colors cursor-pointer ${
                  isCompared
                    ? 'bg-[#5E6D5B] text-white'
                    : 'bg-[#FAF7F2]/95 text-[#221F1D] hover:bg-white'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Product Copy & Actions */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C554E] tracking-[0.06em] uppercase mb-1.5">
          <span className="truncate">
            {product.category} · {product.volume}
          </span>
          <span
            className="inline-flex items-center gap-1 text-[11px] normal-case tracking-normal text-[#5C554E] shrink-0 tabular-nums"
            title="Sample rating for demonstration"
          >
            <Star
              className="w-3 h-3 fill-[#B6945A] text-[#B6945A]"
              strokeWidth={1.5}
            />
            <span>{product.sampleRating.toFixed(1)}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
        >
          <h3 className="font-serif text-xl font-medium text-[#221F1D] leading-snug mb-1.5 group-hover:text-[#5E6D5B] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="text-sm text-[#5C554E] leading-relaxed line-clamp-2 mb-3 flex-1">
          {product.shortDescription}
        </p>

        <p className="text-[11px] text-[#665F58] mb-4 truncate">
          Suited for: {product.skinTypes.slice(0, 3).join(', ')}
        </p>

        <div className="pt-4 border-t border-[#E2D9CC]/80 flex items-center justify-between gap-3">
          <span className="text-[15px] font-medium text-[#221F1D] tabular-nums">
            {formatInr(product.priceInr)}
          </span>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6D5B] ${
              !product.inStock
                ? 'bg-[#EAE1D5] text-[#665F58] cursor-not-allowed'
                : justAdded
                  ? 'bg-[#5E6D5B] text-white cursor-pointer'
                  : 'bg-[#221F1D] text-[#FAF7F2] hover:bg-[#3A3532] cursor-pointer'
            }`}
          >
            {!product.inStock ? (
              <span>Waitlist Only</span>
            ) : justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
