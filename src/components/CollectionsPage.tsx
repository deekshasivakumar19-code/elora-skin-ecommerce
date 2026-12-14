import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import type { Product, ProductCategory } from '../types';
import { formatInr } from '../utils/format';
import { GiftCollectionSection } from './GiftCollectionSection';
import { ProductArtwork } from './ProductArtwork';

interface CollectionsPageProps {
  onSelectCollectionCategory: (category: 'All' | ProductCategory) => void;
  onSelectProduct: (product: Product) => void;
  onAddGiftSetToCart: (products: Product[], title: string) => void;
}

export function CollectionsPage({
  onSelectCollectionCategory,
  onSelectProduct,
  onAddGiftSetToCart,
}: CollectionsPageProps) {
  const [ritualFilter, setRitualFilter] = useState<'All' | 'Morning' | 'Evening'>('All');

  const visible =
    ritualFilter === 'All'
      ? COLLECTIONS
      : COLLECTIONS.filter((c) => c.ritualTime === ritualFilter);

  return (
    <div className="bg-[#FAF7F2]">
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pb-10 border-b border-[#E2D9CC] mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
                Curated Rituals
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#221F1D] mb-3">
                Morning &amp; Evening Collections
              </h1>
              <p className="text-base text-[#5C554E] max-w-2xl leading-relaxed">
                Four deliberate families composed across 31 botanical formulas—from
                breathable daylight protection to restorative evening oils.
              </p>
            </div>

            <div className="inline-flex border border-[#D4C9B9] bg-[#F3EDE3] p-1 self-start">
              {(['All', 'Morning', 'Evening'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRitualFilter(tab)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    ritualFilter === tab
                      ? 'bg-[#221F1D] text-[#FAF7F2]'
                      : 'text-[#5C554E] hover:text-[#221F1D]'
                  }`}
                >
                  {tab === 'Morning' && <Sun className="w-3.5 h-3.5" />}
                  {tab === 'Evening' && <Moon className="w-3.5 h-3.5" />}
                  <span>{tab === 'All' ? 'All Rituals' : `${tab} Rituals`}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <div className="space-y-14">
            {visible.map((col, idx) => {
              const collectionProducts = PRODUCTS.filter(
                (p) => p.collectionId === col.id
              ).slice(0, 5);
              return (
                <motion.article
                  key={col.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-[#E2D9CC] last:border-b-0 items-stretch"
                >
                  <div
                    className={`lg:col-span-6 min-h-[280px] bg-[#EFE9E0] border border-[#E2D9CC] ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <ProductArtwork
                      imageUrl={col.imageUrl}
                      name={col.title}
                      className="w-full h-full"
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-center ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="text-xs tracking-[0.14em] uppercase text-[#B6945A] font-medium mb-2">
                      {col.ritualTime} · {col.kicker}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] mb-3">
                      {col.title}
                    </h2>
                    <p className="text-base text-[#5C554E] leading-relaxed mb-6">
                      {col.description}
                    </p>

                    <div className="space-y-2.5 mb-7">
                      <p className="text-xs tracking-[0.12em] uppercase text-[#5C554E]">
                        Featured Formulations
                      </p>
                      <ul className="divide-y divide-[#E2D9CC] border-y border-[#E2D9CC]">
                        {collectionProducts.map((prod) => (
                          <li key={prod.id}>
                            <button
                              type="button"
                              onClick={() => onSelectProduct(prod)}
                              className="w-full py-3 flex items-center justify-between text-left hover:bg-[#F3EDE3] px-2 transition-colors cursor-pointer"
                            >
                              <span className="font-serif text-lg text-[#221F1D]">
                                {prod.name}
                              </span>
                              <span className="text-sm text-[#5C554E] tabular-nums">
                                {formatInr(prod.priceInr)}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectCollectionCategory(col.categoryFilter)
                        }
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
                      >
                        <span>Explore in Shop</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <GiftCollectionSection
        onAddGiftSetToCart={onAddGiftSetToCart}
        onSelectProduct={onSelectProduct}
      />
    </div>
  );
}
