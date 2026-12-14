import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { formatInr } from '../utils/format';
import { ProductArtwork } from './ProductArtwork';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSearchInShop: (query: string) => void;
}

const SEARCH_SUGGESTIONS = [
  'Squalane',
  'Sensitive Skin',
  'Mineral Sun Veil',
  'Damask Rose',
  'Ceramide',
  'Lip Salve',
  'Oat Milk',
];

export function SearchModal({
  isOpen,
  onClose,
  onSelectProduct,
  onSearchInShop,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.filter((p) => p.isBestSeller).slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q)) ||
        p.skinTypes.some((st) => st.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search ÉLORA SKIN"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1D1916]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF7F2] border border-[#E2D9CC] shadow-2xl overflow-hidden"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearchInShop(query);
                onClose();
              }}
              className="flex items-center border-b border-[#E2D9CC] px-5 py-4 gap-3"
            >
              <Search className="w-5 h-5 text-[#5C554E] shrink-0" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 31 formulations, botanicals, or skin types..."
                className="flex-1 bg-transparent text-base text-[#221F1D] placeholder:text-[#7A7268] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="text-xs text-[#5C554E] hover:text-[#221F1D] cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 flex items-center justify-center text-[#5C554E] hover:text-[#221F1D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            {/* Popular Search Suggestions */}
            <div className="px-5 py-3 bg-[#F3EDE3] border-b border-[#E2D9CC] flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#5C554E] mr-1">
                Suggestions:
              </span>
              {SEARCH_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-2.5 py-1 bg-[#FAF7F2] border border-[#DFD3C3] text-xs text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="p-5 max-h-[58vh] overflow-y-auto">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#5C554E] mb-3">
                {query.trim()
                  ? `${results.length} matching formulations`
                  : 'Signature Highlights'}
              </p>

              {results.length === 0 ? (
                <p className="text-sm text-[#5C554E] py-6 text-center">
                  No formulations found matching &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="divide-y divide-[#E2D9CC]/70">
                  {results.slice(0, 7).map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(item);
                        }}
                        className="w-full py-3 flex items-center gap-4 text-left hover:bg-[#F3EDE3] px-2 transition-colors cursor-pointer"
                      >
                        <div className="w-14 h-14 shrink-0 bg-[#EFE9E0] border border-[#E2D9CC]">
                          <ProductArtwork
                            imageUrl={item.imageUrl}
                            imageCrop={item.imageCrop}
                            name={item.name}
                            className="w-full h-full"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-[#5C554E]">
                            {item.category} · {item.volume}
                          </p>
                          <p className="font-serif text-lg text-[#221F1D] truncate">
                            {item.name}
                          </p>
                        </div>
                        <span className="text-sm font-medium text-[#221F1D] tabular-nums">
                          {formatInr(item.priceInr)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {query.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchInShop(query);
                    onClose();
                  }}
                  className="mt-4 w-full py-2.5 border border-[#221F1D] text-xs font-medium tracking-wide text-[#221F1D] hover:bg-[#221F1D] hover:text-[#FAF7F2] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>View All Results in Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
