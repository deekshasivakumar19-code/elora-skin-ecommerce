import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Moon, Sun } from 'lucide-react';
import {
  COLLECTIONS,
  JOURNAL_ARTICLES,
  PHILOSOPHY_PILLARS,
  PRODUCTS,
  SAMPLE_TESTIMONIALS,
  SKIN_TYPE_DETAILS,
} from '../data/catalog';
import type {
  JournalArticle,
  PageRoute,
  Product,
  ProductCategory,
  SkinType,
} from '../types';
import { FaqSection } from './FaqSection';
import { GiftCollectionSection } from './GiftCollectionSection';
import { HeroSection } from './HeroSection';
import { IngredientEditSection } from './IngredientEditSection';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';
import { RoutineBuilderSection } from './RoutineBuilderSection';

interface HomePageProps {
  wishlistIds: string[];
  compareIds: string[];
  recentlyViewedProducts: Product[];
  onNavigate: (page: PageRoute) => void;
  onSelectCollection: (cat: 'All' | ProductCategory) => void;
  onSelectSkinType: (st: SkinType) => void;
  onExploreIngredient: (term: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddMultipleToCart: (products: Product[], label?: string) => void;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (product: Product) => void;
  onReadArticle: (article: JournalArticle) => void;
}

export function HomePage({
  wishlistIds,
  compareIds,
  recentlyViewedProducts,
  onNavigate,
  onSelectCollection,
  onSelectSkinType,
  onExploreIngredient,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onAddMultipleToCart,
  onToggleWishlist,
  onToggleCompare,
  onReadArticle,
}: HomePageProps) {
  const [ritualFilter, setRitualFilter] = useState<'All' | 'Morning' | 'Evening'>('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'error' | 'success'
  >('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);

  const visibleCollections =
    ritualFilter === 'All'
      ? COLLECTIONS
      : COLLECTIONS.filter((c) => c.ritualTime === ritualFilter);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterMsg(
      'Thank you. You are subscribed to ÉLORA SKIN seasonal letters.'
    );
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* Hero */}
      <HeroSection
        onShopNow={() => onNavigate('shop')}
        onDiscoverStory={() => onNavigate('about')}
      />

      {/* A. The ÉLORA Experience – Brand Philosophy */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-[#FAF7F2] border-b border-[#E2D9CC] overflow-hidden">
        <motion.svg
          aria-hidden="true"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 240 240"
          className="pointer-events-none hidden lg:block absolute -right-12 top-10 w-64 h-64 text-[#DFD3C3]/70"
          fill="none"
        >
          <path
            d="M40 200 C90 140, 140 110, 200 40"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M95 145 C80 115, 100 85, 130 95 C120 120, 110 135, 95 145 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M140 102 C155 72, 185 68, 192 92 C170 104, 152 106, 140 102 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
        </motion.svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 min-h-[320px] lg:min-h-[440px] bg-[#EFE9E0] border border-[#E2D9CC]"
            >
              <ProductArtwork
                imageUrl="/src/assets/images/product_body_oil_1797247668397.jpg"
                name="ÉLORA SKIN botanical ritual composition on travertine stone"
                className="w-full h-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-3">
                The ÉLORA Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#221F1D] leading-[1.15] mb-5">
                Restraint, Botanical Clarity, and Unhurried Ritual.
              </h2>
              <p className="text-base text-[#3F3A35] leading-relaxed mb-4">
                ÉLORA SKIN was conceived around a quiet conviction: luminous
                skin comes from steadiness, not excess. Rather than overwhelming
                routines with harsh actives, we compose balanced botanical
                emulsions that honour the skin’s natural barrier.
              </p>
              <p className="text-base text-[#5C554E] leading-relaxed mb-8">
                Every glass dropper and stoneware jar is proportioned to invite
                calm morning and evening stillness.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#221F1D] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
                >
                  <span>Read Our Brand Story</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D8CDBE]">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 sm:p-7 border-r border-b border-[#D8CDBE] bg-[#F3EDE3]/45"
              >
                <p className="text-xs tracking-[0.16em] text-[#B6945A] font-medium mb-3 tabular-nums">
                  {pillar.number}.
                </p>
                <h3 className="font-serif text-2xl font-normal text-[#221F1D] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5C554E] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. Curated Rituals (Morning & Evening Collections) */}
      <section className="py-16 sm:py-20 bg-[#F3EDE3]/60 border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
                Morning &amp; Evening Collections
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D]">
                Curated Rituals
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex border border-[#D4C9B9] bg-[#FAF7F2] p-1">
                {(['All', 'Morning', 'Evening'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRitualFilter(tab)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      ritualFilter === tab
                        ? 'bg-[#221F1D] text-[#FAF7F2]'
                        : 'text-[#5C554E] hover:text-[#221F1D]'
                    }`}
                  >
                    {tab === 'Morning' && <Sun className="w-3.5 h-3.5" />}
                    {tab === 'Evening' && <Moon className="w-3.5 h-3.5" />}
                    <span>{tab === 'All' ? 'All Rituals' : tab}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              visibleCollections.length === 2
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-4'
            } gap-6 lg:gap-7`}
          >
            {visibleCollections.map((col, index) => (
              <motion.button
                key={col.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectCollection(col.categoryFilter)}
                className="group text-left bg-[#FAF7F2] border border-[#E2D9CC] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5E6D5B]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9E0]">
                  <ProductArtwork
                    imageUrl={col.imageUrl}
                    name={col.title}
                    className="w-full h-full"
                    imageClassName="group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.12em] uppercase text-[#B6945A] font-medium mb-1.5">
                      {col.ritualTime} · {col.kicker}
                    </p>
                    <h3 className="font-serif text-2xl font-normal text-[#221F1D] mb-2 group-hover:text-[#5E6D5B] transition-colors">
                      {col.title}
                    </h3>
                    <p className="text-sm text-[#5C554E] leading-relaxed">
                      {col.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#221F1D]">
                    <span>Shop Collection</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* C. Shop by Skin Type */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
                General Browsing Guidance
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] mb-2">
                Shop by Skin Type
              </h2>
              <p className="text-sm text-[#5C554E] max-w-xl">
                Select your complexion profile to explore matching textures and
                botanical weight. For general product discovery only.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('skin-type')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#221F1D] hover:text-[#5E6D5B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Skin Type Guide</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SKIN_TYPE_DETAILS.map((st, idx) => (
              <motion.button
                key={st.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => onSelectSkinType(st.id)}
                className="group bg-[#F3EDE3] border border-[#E2D9CC] hover:bg-[#221F1D] hover:border-[#221F1D] text-left transition-colors duration-200 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                <div className="w-full">
                  <div className="aspect-[4/3] w-full bg-[#EFE9E0] overflow-hidden">
                    <ProductArtwork
                      imageUrl={st.imageUrl}
                      name={st.id}
                      className="w-full h-full"
                      imageClassName="group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 pb-3">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#B6945A] mb-1">
                      0{idx + 1}
                    </p>
                    <h3 className="font-serif text-2xl text-[#221F1D] group-hover:text-[#FAF7F2] mb-1 transition-colors">
                      {st.id}
                    </h3>
                    <p className="text-xs text-[#5C554E] group-hover:text-[#DED5C8] leading-relaxed transition-colors">
                      {st.subtitle}
                    </p>
                  </div>
                </div>
                <span className="px-5 pb-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#221F1D] group-hover:text-[#FAF7F2] transition-colors">
                  <span>Browse Formulas</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* D. Best Sellers */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F3EDE3]/55 border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
                Signature Formulations · Sample Ratings
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D]">
                Best Sellers
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#221F1D] hover:text-[#5E6D5B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Shop All 31 Formulations</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {bestSellers.map((product) => (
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

      {/* Interactive Skincare Routine Builder */}
      <RoutineBuilderSection
        onSelectProduct={onSelectProduct}
        onAddMultipleToCart={(prods) =>
          onAddMultipleToCart(prods, 'Added 4-step skincare routine to bag')
        }
      />

      {/* Gift Collection Coffrets */}
      <GiftCollectionSection
        onAddGiftSetToCart={(prods, title) =>
          onAddMultipleToCart(prods, `Added ${title} items to bag`)
        }
        onSelectProduct={onSelectProduct}
      />

      {/* E. The Ingredient Edit */}
      <IngredientEditSection onExploreIngredient={onExploreIngredient} />

      {/* F. Your Skincare Journal */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
                Beauty Education &amp; Notes
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D]">
                Your Skincare Journal
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('journal')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#221F1D] hover:text-[#5E6D5B] transition-colors cursor-pointer"
            >
              <span>View All Essays</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group bg-[#F3EDE3] border border-[#E2D9CC] flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onReadArticle(article)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9E0] cursor-pointer"
                >
                  <ProductArtwork
                    imageUrl={article.imageUrl}
                    name={article.title}
                    className="w-full h-full"
                    imageClassName="group-hover:scale-105"
                  />
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C554E] mb-2">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-serif text-xl font-normal text-[#221F1D] leading-snug mb-2">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onReadArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#221F1D] hover:text-[#5E6D5B] transition-colors cursor-pointer self-start"
                  >
                    <span>Read Essay</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed Strip (if any) */}
      {recentlyViewedProducts.length > 0 && (
        <section className="py-14 bg-[#F3EDE3]/45 border-b border-[#E2D9CC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="mb-8">
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-1">
                Continue Exploring
              </p>
              <h2 className="font-serif text-3xl font-normal text-[#221F1D]">
                Recently Viewed
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewedProducts.slice(0, 4).map((product) => (
                <ProductCard
                  key={`home-recent-${product.id}`}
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
      )}

      {/* G. Customer Reviews (Sample/Demo Testimonials) */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
                Sample Customer Reviews · Illustrative Demo Data
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D]">
                Customer Impressions
              </h2>
            </div>
            <p className="text-xs text-[#665F58]">
              Clearly labelled sample testimonials for portfolio demonstration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="p-7 bg-[#F3EDE3] border border-[#E2D9CC] flex flex-col justify-between"
              >
                <p className="font-serif text-xl text-[#221F1D] leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="pt-4 border-t border-[#DFD3C3]">
                  <p className="text-sm font-medium text-[#221F1D]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#5C554E] mt-0.5">{item.city}</p>
                  <p className="text-xs text-[#5E6D5B] mt-1">
                    {item.productUsed}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* I. FAQ */}
      <FaqSection />

      {/* H. Newsletter & J. Quick Correspondence Link */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Seasonal Letters
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] mb-3">
            Receive Quiet Notes from the Atelier
          </h2>
          <p className="text-sm sm:text-base text-[#5C554E] mb-8 max-w-lg mx-auto">
            Occasional seasonal formulation essays, gentle ritual guides, and
            early notice when new batches arrive.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            noValidate
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
              }}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="flex-1 px-4 py-3.5 bg-[#F3EDE3] border border-[#D4C9B9] text-sm text-[#221F1D] placeholder:text-[#7A7268] focus:outline-none focus:border-[#5E6D5B]"
            />
            <button
              type="submit"
              className="px-7 py-3.5 bg-[#221F1D] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#3A3532] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </form>

          {newsletterStatus === 'error' && (
            <p role="alert" className="mt-3 text-xs text-[#9E3F33]">
              {newsletterMsg}
            </p>
          )}
          {newsletterStatus === 'success' && (
            <p
              role="status"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#495746]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{newsletterMsg}</span>
            </p>
          )}

          <div className="mt-10 pt-8 border-t border-[#E2D9CC] flex flex-wrap items-center justify-center gap-6 text-xs text-[#5C554E]">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#221F1D] underline underline-offset-4 cursor-pointer"
            >
              Contact the Atelier
            </button>
            <button
              type="button"
              onClick={() => onNavigate('track-order')}
              className="hover:text-[#221F1D] underline underline-offset-4 cursor-pointer"
            >
              Track a Demo Order
            </button>
            <button
              type="button"
              onClick={() => onNavigate('account')}
              className="hover:text-[#221F1D] underline underline-offset-4 cursor-pointer"
            >
              My Account &amp; Order History
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
