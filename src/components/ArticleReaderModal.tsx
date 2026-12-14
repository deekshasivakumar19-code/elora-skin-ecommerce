import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { JournalArticle } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface ArticleReaderModalProps {
  article: JournalArticle | null;
  onClose: () => void;
  onExploreShop: () => void;
}

export function ArticleReaderModal({
  article,
  onClose,
  onExploreShop,
}: ArticleReaderModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1D1916]/60 backdrop-blur-xs"
          />

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF7F2] border border-[#E2D9CC] shadow-2xl max-h-[88vh] overflow-y-auto my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-20 w-10 h-10 flex items-center justify-center bg-[#FAF7F2]/95 border border-[#E2D9CC] text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>

            {article.imageUrl && (
              <div className="aspect-[16/9] w-full bg-[#EFE9E0]">
                <ProductArtwork
                  imageUrl={article.imageUrl}
                  name={article.title}
                  className="w-full h-full"
                />
              </div>
            )}

            <div className="p-6 sm:p-10">
              <div className="flex items-center gap-2 text-xs text-[#5C554E] tracking-wider uppercase mb-3">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h2
                id="journal-modal-title"
                className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] leading-tight mb-6"
              >
                {article.title}
              </h2>

              <div className="space-y-4 text-base text-[#3F3A35] leading-relaxed">
                {article.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2D9CC] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm text-[#5C554E] hover:text-[#221F1D] transition-colors cursor-pointer"
                >
                  Close Essay
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onExploreShop();
                  }}
                  className="px-6 py-2.5 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
                >
                  Explore Related Formulas
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
