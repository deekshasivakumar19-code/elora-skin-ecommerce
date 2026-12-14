import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Moon, Plus, Sun } from 'lucide-react';
import { PRODUCTS, SKIN_TYPES } from '../data/catalog';
import type { Product, SkinType } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface RoutineBuilderSectionProps {
  onSelectProduct: (product: Product) => void;
  onAddMultipleToCart: (products: Product[]) => void;
}

export function RoutineBuilderSection({
  onSelectProduct,
  onAddMultipleToCart,
}: RoutineBuilderSectionProps) {
  const [ritualTime, setRitualTime] = useState<'morning' | 'evening'>('morning');
  const [skinType, setSkinType] = useState<SkinType>('Dry Skin');
  const [addedRoutine, setAddedRoutine] = useState(false);

  const routineSteps = useMemo(() => {
    const pick = (categories: string[], fallbackId: string): Product => {
      const match =
        PRODUCTS.find(
          (p) =>
            categories.includes(p.category) &&
            p.skinTypes.includes(skinType) &&
            p.inStock
        ) ??
        PRODUCTS.find((p) => categories.includes(p.category) && p.inStock) ??
        PRODUCTS.find((p) => p.id === fallbackId)!;
      return match;
    };

    const step1 = pick(['Face Cleansers'], 'elora-sage-gel-cleanser');
    const step2 = pick(['Toners'], 'elora-rosewater-essence-mist');
    const step3 = pick(['Face Serums'], 'elora-lumiere-serum');
    const step4 =
      ritualTime === 'morning'
        ? pick(['Sunscreens'], 'elora-mineral-sun-veil')
        : pick(['Moisturisers', 'Face Masks'], 'elora-velvet-barrier-cream');

    return [
      { stepLabel: '01 · Cleanse', product: step1 },
      { stepLabel: '02 · Prep & Mist', product: step2 },
      { stepLabel: '03 · Treat', product: step3 },
      {
        stepLabel:
          ritualTime === 'morning' ? '04 · Daylight Shield' : '04 · Seal & Rest',
        product: step4,
      },
    ];
  }, [ritualTime, skinType]);

  const routineTotal = routineSteps.reduce(
    (sum, s) => sum + s.product.priceInr,
    0
  );

  const handleAddRoutine = () => {
    onAddMultipleToCart(routineSteps.map((s) => s.product));
    setAddedRoutine(true);
    window.setTimeout(() => setAddedRoutine(false), 1600);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F3EDE3]/70 border-b border-[#E2D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
              Interactive Ritual Guide · Non-Medical Browsing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] mb-2">
              Skincare Routine Builder
            </h2>
            <p className="text-sm sm:text-base text-[#5C554E] max-w-xl">
              Preview a four-step sample morning or evening pairing tailored by
              texture comfort for your skin type.
            </p>
          </div>

          {/* AM / PM & Skin Type Selectors */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex border border-[#D4C9B9] bg-[#FAF7F2] p-1">
              <button
                type="button"
                onClick={() => setRitualTime('morning')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  ritualTime === 'morning'
                    ? 'bg-[#221F1D] text-[#FAF7F2]'
                    : 'text-[#5C554E] hover:text-[#221F1D]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Morning</span>
              </button>
              <button
                type="button"
                onClick={() => setRitualTime('evening')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  ritualTime === 'evening'
                    ? 'bg-[#221F1D] text-[#FAF7F2]'
                    : 'text-[#5C554E] hover:text-[#221F1D]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Evening</span>
              </button>
            </div>

            <select
              value={skinType}
              onChange={(e) => setSkinType(e.target.value as SkinType)}
              aria-label="Select skin type for routine builder"
              className="px-4 py-2.5 bg-[#FAF7F2] border border-[#D4C9B9] text-xs sm:text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B] cursor-pointer"
            >
              {SKIN_TYPES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4-Step Sequence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {routineSteps.map(({ stepLabel, product }, idx) => (
            <motion.div
              key={`${ritualTime}-${skinType}-${product.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-[#FAF7F2] border border-[#E2D9CC] flex flex-col"
            >
              <div className="px-4 py-2.5 border-b border-[#E2D9CC] bg-[#EAE1D5]/45 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#5C554E]">
                <span>{stepLabel}</span>
                <span>{product.volume}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="aspect-[4/3] w-full bg-[#EFE9E0] overflow-hidden cursor-pointer"
              >
                <ProductArtwork
                  imageUrl={product.imageUrl}
                  imageCrop={product.imageCrop}
                  name={product.name}
                  className="w-full h-full"
                  imageClassName="hover:scale-105"
                />
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left cursor-pointer"
                  >
                    <h3 className="font-serif text-xl text-[#221F1D] hover:text-[#5E6D5B] transition-colors mb-1">
                      {product.name}
                    </h3>
                  </button>
                  <p className="text-xs text-[#5C554E] leading-relaxed mb-3">
                    {product.skinFeel}
                  </p>
                </div>

                <p className="text-sm font-medium text-[#221F1D] tabular-nums pt-3 border-t border-[#E2D9CC]">
                  {formatInr(product.priceInr)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Full Routine Action Bar */}
        <div className="p-5 sm:p-6 bg-[#FAF7F2] border border-[#E2D9CC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#5C554E]">
              Complete 4-Step {ritualTime === 'morning' ? 'Morning' : 'Evening'}{' '}
              Edit · {skinType}
            </p>
            <p className="font-serif text-2xl text-[#221F1D] tabular-nums">
              Combined Total: {formatInr(routineTotal)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddRoutine}
            className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer ${
              addedRoutine
                ? 'bg-[#5E6D5B] text-white'
                : 'bg-[#221F1D] text-[#FAF7F2] hover:bg-[#3A3532]'
            }`}
          >
            {addedRoutine ? (
              <>
                <Check className="w-4 h-4" />
                <span>4-Step Routine Added to Bag</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Add Full Routine to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
