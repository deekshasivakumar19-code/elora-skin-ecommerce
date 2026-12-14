import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/catalog';
import type { JournalArticle } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface JournalPageProps {
  onReadArticle: (article: JournalArticle) => void;
}

export function JournalPage({ onReadArticle }: JournalPageProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pb-10 border-b border-[#E2D9CC] mb-12"
        >
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Journal &amp; Beauty Insights
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#221F1D] mb-3">
            Notes on Botanical Care
          </h1>
          <p className="text-base text-[#5C554E] max-w-2xl">
            Short essays on skin barrier comfort, seasonal hydration, and the
            tactile craft behind ÉLORA SKIN.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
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
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5C554E] mb-2">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl font-normal text-[#221F1D] leading-snug mb-3">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#5C554E] leading-relaxed mb-6">
                    {article.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onReadArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#221F1D] hover:text-[#5E6D5B] transition-colors cursor-pointer self-start"
                >
                  <span>Read Full Essay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
