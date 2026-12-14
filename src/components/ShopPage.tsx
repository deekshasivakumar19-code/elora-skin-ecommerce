import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  GitCompareArrows,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  SKIN_TYPES,
} from '../data/catalog';
import type {
  Product,
  ProductCategory,
  SkinType,
  SortOption,
} from '../types';
import { ProductCard } from './ProductCard';

interface ShopPageProps {
  selectedCategory: 'All' | ProductCategory;
  onSelectCategory: (cat: 'All' | ProductCategory) => void;
  selectedSkinType: 'All' | SkinType;
  onSelectSkinType: (st: 'All' | SkinType) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  wishlistIds: string[];
  compareIds: string[];
  recentlyViewedProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (product: Product) => void;
  onOpenCompareModal: () => void;
}

type PriceRangeFilter = 'all' | 'under-2000' | '2000-3000' | 'above-3000';

export function ShopPage({
  selectedCategory,
  onSelectCategory,
  selectedSkinType,
  onSelectSkinType,
  searchQuery,
  onSearchChange,
  wishlistIds,
  compareIds,
  recentlyViewedProducts,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onOpenCompareModal,
}: ShopPageProps) {
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedSkinType !== 'All' ||
    priceRange !== 'all' ||
    inStockOnly ||
    featuredOnly ||
    searchQuery.trim() !== '';

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (
        selectedSkinType !== 'All' &&
        !item.skinTypes.includes(selectedSkinType)
      ) {
        return false;
      }
      if (inStockOnly && !item.inStock) return false;
      if (featuredOnly && !item.isFeatured) return false;

      if (priceRange === 'under-2000' && item.priceInr >= 2000) return false;
      if (
        priceRange === '2000-3000' &&
        (item.priceInr < 2000 || item.priceInr > 3000)
      ) {
        return false;
      }
      if (priceRange === 'above-3000' && item.priceInr <= 3000) return false;

      if (query !== '') {
        const hitsName = item.name.toLowerCase().includes(query);
        const hitsCategory = item.category.toLowerCase().includes(query);
        const hitsDesc = item.shortDescription.toLowerCase().includes(query);
        const hitsIng = item.ingredients.some((ing) =>
          ing.toLowerCase().includes(query)
        );
        const hitsSkin = item.skinTypes.some((st) =>
          st.toLowerCase().includes(query)
        );
        if (!hitsName && !hitsCategory && !hitsDesc && !hitsIng && !hitsSkin) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.priceInr - a.priceInr);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => b.sampleRating - a.sampleRating);
    } else {
      sorted.sort(
        (a, b) =>
          (b.isBestSeller ? 2 : b.isFeatured ? 1 : 0) -
          (a.isBestSeller ? 2 : a.isFeatured ? 1 : 0)
      );
    }

    return sorted;
  }, [
    selectedCategory,
    selectedSkinType,
    priceRange,
    inStockOnly,
    featuredOnly,
    searchQuery,
    sortBy,
  ]);

  const handleResetAll = () => {
    onSelectCategory('All');
    onSelectSkinType('All');
    setPriceRange('all');
    setInStockOnly(false);
    setFeaturedOnly(false);
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Shop Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pb-8 border-b border-[#E2D9CC] mb-8"
        >
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Formulations · 31 Botanical Essentials
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#221F1D] mb-2">
                The Apothecary Collection
              </h1>
              <p className="text-sm sm:text-base text-[#5C554E] max-w-2xl">
                Filter across nine skincare categories and five skin types.
                Ratings shown are sample demonstration figures.
              </p>
            </div>
            <div className="flex items-center gap-4">
              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenCompareModal}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#5E6D5B] text-white text-xs font-medium tracking-wide hover:bg-[#495746] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <GitCompareArrows className="w-3.5 h-3.5" />
                  <span>Compare ({compareIds.length})</span>
                </button>
              )}
              <p className="text-xs sm:text-sm text-[#5C554E] tabular-nums whitespace-nowrap">
                {filteredProducts.length} of {PRODUCTS.length} formulas
              </p>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-5"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B] ${
                  active
                    ? 'bg-[#221F1D] text-[#FAF7F2] font-medium'
                    : 'bg-[#F3EDE3] text-[#5C554E] hover:text-[#221F1D] hover:bg-[#EAE1D5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Multi-Dimensional Filter Bar: Skin Type, Price, Availability, Featured, Search, Sort */}
        <div className="p-4 sm:p-5 bg-[#F3EDE3] border border-[#E2D9CC] mb-10 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Skin Type */}
            <div>
              <label
                htmlFor="filter-skin-type"
                className="block text-[11px] uppercase tracking-wider text-[#5C554E] mb-1"
              >
                Skin Type Guidance
              </label>
              <select
                id="filter-skin-type"
                value={selectedSkinType}
                onChange={(e) =>
                  onSelectSkinType(e.target.value as 'All' | SkinType)
                }
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B] cursor-pointer"
              >
                <option value="All">All Skin Types</option>
                {SKIN_TYPES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label
                htmlFor="filter-price"
                className="block text-[11px] uppercase tracking-wider text-[#5C554E] mb-1"
              >
                Price Range (INR)
              </label>
              <select
                id="filter-price"
                value={priceRange}
                onChange={(e) =>
                  setPriceRange(e.target.value as PriceRangeFilter)
                }
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B] cursor-pointer"
              >
                <option value="all">All Prices</option>
                <option value="under-2000">Under ₹2,000</option>
                <option value="2000-3000">₹2,000 – ₹3,000</option>
                <option value="above-3000">Above ₹3,000</option>
              </select>
            </div>

            {/* Search */}
            <div>
              <label
                htmlFor="filter-search"
                className="block text-[11px] uppercase tracking-wider text-[#5C554E] mb-1"
              >
                Search Catalog
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#5C554E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.6}
                />
                <input
                  id="filter-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Name, ingredient, skin type..."
                  className="w-full pl-9 pr-8 py-2.5 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] placeholder:text-[#7A7268] focus:outline-none focus:border-[#5E6D5B]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C554E] hover:text-[#221F1D] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Sort */}
            <div>
              <label
                htmlFor="filter-sort"
                className="block text-[11px] uppercase tracking-wider text-[#5C554E] mb-1"
              >
                Sort Formulations
              </label>
              <div className="relative flex items-center">
                <SlidersHorizontal
                  className="w-4 h-4 text-[#5C554E] absolute left-3 pointer-events-none"
                  strokeWidth={1.6}
                />
                <select
                  id="filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full pl-9 pr-3 py-2.5 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B] cursor-pointer"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="rating-desc">Highest Sample Rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* Toggle Pills + Clear All */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2D9CC]">
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs text-[#221F1D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="accent-[#221F1D] w-4 h-4"
                />
                <span>In Stock Only</span>
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-[#221F1D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => setFeaturedOnly(e.target.checked)}
                  className="accent-[#221F1D] w-4 h-4"
                />
                <span>Featured Formulations</span>
              </label>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E6D5B] hover:text-[#221F1D] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear All Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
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
        ) : (
          <div className="py-20 px-6 text-center bg-[#F3EDE3] border border-[#E2D9CC]">
            <p className="font-serif text-2xl text-[#221F1D] mb-2">
              No formulations match your current filters.
            </p>
            <p className="text-sm text-[#5C554E] mb-6 max-w-md mx-auto">
              Try clearing one or more filters to browse all 31 botanical face
              and body formulas.
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="px-6 py-2.5 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Recently Viewed Strip inside Shop */}
        {recentlyViewedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#E2D9CC]">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-1">
                  Your Browsing History
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#221F1D]">
                  Recently Viewed
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewedProducts.slice(0, 4).map((product) => (
                <ProductCard
                  key={`recent-${product.id}`}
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
        )}
      </div>
    </section>
  );
}
