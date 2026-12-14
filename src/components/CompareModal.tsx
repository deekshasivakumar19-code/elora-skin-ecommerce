import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GitCompareArrows, Plus, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface CompareModalProps {
  isOpen: boolean;
  compareIds: string[];
  onClose: () => void;
  onRemoveCompare: (productId: string) => void;
  onClearCompare: () => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function CompareModal({
  isOpen,
  compareIds,
  onClose,
  onRemoveCompare,
  onClearCompare,
  onAddToCart,
  onSelectProduct,
}: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const items = PRODUCTS.filter((p) => compareIds.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Compare Formulations"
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
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl bg-[#FAF7F2] border border-[#E2D9CC] shadow-2xl max-h-[88vh] overflow-y-auto my-auto"
          >
            <div className="px-6 py-5 border-b border-[#E2D9CC] flex items-center justify-between gap-4 sticky top-0 bg-[#FAF7F2] z-10">
              <div className="flex items-center gap-2.5">
                <GitCompareArrows className="w-5 h-5 text-[#B6945A]" />
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#221F1D]">
                  Formulation Comparison ({items.length}/3)
                </h2>
              </div>

              <div className="flex items-center gap-3">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCompare}
                    className="text-xs text-[#5C554E] hover:text-[#221F1D] underline underline-offset-4 cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close comparison"
                  className="w-9 h-9 flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {items.length === 0 ? (
                <div className="py-14 text-center">
                  <p className="font-serif text-2xl text-[#221F1D] mb-2">
                    Select up to 3 formulations to compare side by side.
                  </p>
                  <p className="text-sm text-[#5C554E]">
                    Hover over any product card and tap &ldquo;Compare&rdquo; to
                    examine texture, ingredients, and skin type compatibility.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E2D9CC]">
                        <th className="py-4 pr-4 w-40 text-xs uppercase tracking-wider text-[#5C554E] font-medium align-top">
                          Formulation
                        </th>
                        {items.map((item) => (
                          <th
                            key={item.id}
                            className="py-4 px-4 align-top font-normal"
                          >
                            <div className="relative aspect-[4/3] w-full bg-[#EFE9E0] border border-[#E2D9CC] mb-3">
                              <ProductArtwork
                                imageUrl={item.imageUrl}
                                imageCrop={item.imageCrop}
                                name={item.name}
                                className="w-full h-full"
                              />
                              <button
                                type="button"
                                onClick={() => onRemoveCompare(item.id)}
                                aria-label={`Remove ${item.name} from comparison`}
                                className="absolute top-2 right-2 w-7 h-7 bg-[#FAF7F2]/90 flex items-center justify-center text-[#5C554E] hover:text-[#221F1D] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectProduct(item);
                              }}
                              className="font-serif text-xl text-[#221F1D] hover:text-[#5E6D5B] text-left cursor-pointer"
                            >
                              {item.name}
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9CC] text-sm">
                      <tr>
                        <td className="py-3.5 pr-4 text-xs uppercase tracking-wider text-[#5C554E]">
                          Category &amp; Size
                        </td>
                        {items.map((item) => (
                          <td key={item.id} className="py-3.5 px-4 text-[#221F1D]">
                            {item.category} · {item.volume}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-xs uppercase tracking-wider text-[#5C554E]">
                          Price (INR)
                        </td>
                        {items.map((item) => (
                          <td
                            key={item.id}
                            className="py-3.5 px-4 font-medium text-[#221F1D] tabular-nums"
                          >
                            {formatInr(item.priceInr)}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-xs uppercase tracking-wider text-[#5C554E]">
                          Skin Type Guidance
                        </td>
                        {items.map((item) => (
                          <td key={item.id} className="py-3.5 px-4 text-[#3F3A35]">
                            {item.skinTypes.join(', ')}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-xs uppercase tracking-wider text-[#5C554E]">
                          Key Ingredients
                        </td>
                        {items.map((item) => (
                          <td key={item.id} className="py-3.5 px-4 text-[#3F3A35]">
                            {item.ingredients.join(', ')}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-xs uppercase tracking-wider text-[#5C554E]">
                          Skin Feel
                        </td>
                        {items.map((item) => (
                          <td key={item.id} className="py-3.5 px-4 text-[#221F1D]">
                            {item.skinFeel}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-xs uppercase tracking-wider text-[#5C554E]">
                          Sample Rating
                        </td>
                        {items.map((item) => (
                          <td
                            key={item.id}
                            className="py-3.5 px-4 text-[#5C554E] tabular-nums"
                          >
                            {item.sampleRating.toFixed(1)} / 5.0 (Demo)
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-4 pr-4" />
                        {items.map((item) => (
                          <td key={item.id} className="py-4 px-4">
                            <button
                              type="button"
                              disabled={!item.inStock}
                              onClick={() => onAddToCart(item)}
                              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-wide ${
                                item.inStock
                                  ? 'bg-[#221F1D] text-[#FAF7F2] hover:bg-[#3A3532] cursor-pointer'
                                  : 'bg-[#EAE1D5] text-[#665F58] cursor-not-allowed'
                              }`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>
                                {item.inStock ? 'Add to Bag' : 'Waitlist'}
                              </span>
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
