import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, SKIN_TYPE_DETAILS } from '../data/catalog';
import type { Product, SkinType } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface SkinTypePageProps {
  initialSkinType: 'All' | SkinType;
  wishlistIds: string[];
  compareIds: string[];
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (product: Product) => void;
  onBrowseInShop: (skinType: SkinType) => void;
}

export function SkinTypePage({
  initialSkinType,
  wishlistIds,
  compareIds,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onBrowseInShop,
}: SkinTypePageProps) {
  const [activeSkinType, setActiveSkinType] = useState<SkinType>(
    initialSkinType === 'All' ? 'Dry Skin' : initialSkinType
  );

  const activeInfo =
    SKIN_TYPE_DETAILS.find((s) => s.id === activeSkinType) ??
    SKIN_TYPE_DETAILS[0];

  const matchingProducts = PRODUCTS.filter((p) =>
    p.skinTypes.includes(activeSkinType)
  );

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pb-8 border-b border-[#E2D9CC] mb-10"
        >
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Skin Type Discovery
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#221F1D] mb-3">
            Explore by Skin Type
          </h1>
          <p className="text-sm sm:text-base text-[#5C554E] max-w-2xl leading-relaxed">
            General product browsing guidance tailored around texture weight
            and botanical comfort. Not intended as medical diagnosis or a
            guarantee of skincare outcomes.
          </p>
        </motion.div>

        {/* Skin Type Selector Cards with Editorial Photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {SKIN_TYPE_DETAILS.map((info) => {
            const isSelected = info.id === activeSkinType;
            return (
              <button
                key={info.id}
                type="button"
                onClick={() => setActiveSkinType(info.id)}
                className={`group text-left border overflow-hidden transition-colors cursor-pointer flex flex-col ${
                  isSelected
                    ? 'bg-[#221F1D] text-[#FAF7F2] border-[#221F1D]'
                    : 'bg-[#F3EDE3] text-[#221F1D] border-[#E2D9CC] hover:bg-[#EAE1D5]'
                }`}
              >
                <div className="aspect-[4/3] w-full bg-[#EFE9E0] overflow-hidden">
                  <ProductArtwork
                    imageUrl={info.imageUrl}
                    name={info.id}
                    className="w-full h-full"
                    imageClassName="group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h2 className="font-serif text-2xl font-normal mb-0.5">
                    {info.id}
                  </h2>
                  <p
                    className={`text-xs ${
                      isSelected ? 'text-[#DED5C8]' : 'text-[#5C554E]'
                    }`}
                  >
                    {info.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Skin Type Editorial Guidance Banner */}
        <div className="bg-[#F3EDE3] border border-[#E2D9CC] mb-12 grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
          <div className="lg:col-span-4 min-h-[220px] bg-[#EFE9E0]">
            <ProductArtwork
              imageUrl={activeInfo.imageUrl}
              name={`${activeInfo.id} collection photography`}
              className="w-full h-full"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs tracking-[0.14em] uppercase text-[#B6945A] font-medium mb-1.5">
              Browsing Guidance · {activeInfo.id}
            </p>
            <h3 className="font-serif text-3xl text-[#221F1D] mb-2">
              {activeInfo.subtitle}
            </h3>
            <p className="text-sm sm:text-base text-[#3F3A35] leading-relaxed">
              {activeInfo.guidance}
            </p>
          </div>

          <div className="lg:col-span-3 p-6 sm:p-8 space-y-3 text-sm border-t lg:border-t-0 lg:border-l border-[#DFD3C3] flex flex-col justify-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#5C554E] block">
                Recommended Textures
              </span>
              <span className="text-[#221F1D]">{activeInfo.textureFocus}</span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#5C554E] block">
                Key Botanicals
              </span>
              <span className="text-[#221F1D]">
                {activeInfo.featuredIngredient}
              </span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onBrowseInShop(activeInfo.id)}
                className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#221F1D] hover:text-[#5E6D5B] transition-colors cursor-pointer"
              >
                <span>Open Filtered View in Shop</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Matching Formulations */}
        <div className="mb-6 flex items-end justify-between">
          <h3 className="font-serif text-2xl sm:text-3xl text-[#221F1D]">
            Formulations Suited for {activeSkinType} ({matchingProducts.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {matchingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              isCompared={compareIds.includes(product.id)}
              onSelectProduct={onSelectProduct}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
