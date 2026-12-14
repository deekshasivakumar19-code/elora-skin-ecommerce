import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Gift } from 'lucide-react';
import { GIFT_COFFRETS, PRODUCTS } from '../data/catalog';
import type { GiftCoffret, Product } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface GiftCollectionSectionProps {
  onAddGiftSetToCart: (products: Product[], title: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function GiftCollectionSection({
  onAddGiftSetToCart,
  onSelectProduct,
}: GiftCollectionSectionProps) {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddSet = (coffret: GiftCoffret) => {
    const items = coffret.includedProductIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));

    if (items.length === 0) return;
    onAddGiftSetToCart(items, coffret.title);
    setAddedId(coffret.id);
    window.setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E2D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Presentation Coffrets
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] mb-2">
            The Gift Collection
          </h2>
          <p className="text-sm sm:text-base text-[#5C554E] max-w-xl">
            Curated multi-step pairings housed in keepsake unbleached linen
            boxes for quiet seasonal gifting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {GIFT_COFFRETS.map((coffret, idx) => {
            const included = coffret.includedProductIds
              .map((id) => PRODUCTS.find((p) => p.id === id))
              .filter((p): p is Product => Boolean(p));

            return (
              <motion.article
                key={coffret.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-[#F3EDE3] border border-[#E2D9CC] flex flex-col overflow-hidden"
              >
                <div className="aspect-[4/3] w-full bg-[#EFE9E0] overflow-hidden">
                  <ProductArtwork
                    imageUrl={coffret.imageUrl}
                    name={coffret.title}
                    className="w-full h-full"
                    imageClassName="hover:scale-105"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#B6945A] font-medium mb-1">
                      {coffret.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl text-[#221F1D] mb-2">
                      {coffret.title}
                    </h3>
                    <p className="text-sm text-[#5C554E] leading-relaxed mb-4">
                      {coffret.description}
                    </p>

                    <div className="mb-5 pt-3 border-t border-[#DFD3C3]">
                      <p className="text-[11px] uppercase tracking-wider text-[#5C554E] mb-1.5">
                        Inside the Box:
                      </p>
                      <ul className="space-y-1">
                        {included.map((prod) => (
                          <li key={prod.id}>
                            <button
                              type="button"
                              onClick={() => onSelectProduct(prod)}
                              className="text-xs text-[#221F1D] hover:text-[#5E6D5B] underline underline-offset-2 decoration-[#D4C9B9] text-left cursor-pointer"
                            >
                              {prod.name} ({prod.volume})
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DFD3C3] flex items-center justify-between gap-3">
                    <span className="text-base font-medium text-[#221F1D] tabular-nums">
                      {formatInr(coffret.priceInr)}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAddSet(coffret)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                        addedId === coffret.id
                          ? 'bg-[#5E6D5B] text-white'
                          : 'bg-[#221F1D] text-[#FAF7F2] hover:bg-[#3A3532]'
                      }`}
                    >
                      {addedId === coffret.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Set Added</span>
                        </>
                      ) : (
                        <>
                          <Gift className="w-3.5 h-3.5" />
                          <span>Add Gift Set</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
