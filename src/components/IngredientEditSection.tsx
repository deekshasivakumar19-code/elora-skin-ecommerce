import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INGREDIENT_EDIT } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface IngredientEditSectionProps {
  onExploreIngredient: (searchTerm: string) => void;
}

export function IngredientEditSection({
  onExploreIngredient,
}: IngredientEditSectionProps) {
  return (
    <section className="py-16 sm:py-20 bg-[#EAE1D5]/45 border-b border-[#E2D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Botanical Glossary
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] mb-2">
            The Ingredient Edit
          </h2>
          <p className="text-sm sm:text-base text-[#5C554E]">
            Educational notes on the plant lipids, floral hydrosols, and mineral
            filters woven across our formulations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INGREDIENT_EDIT.map((ing, idx) => (
            <motion.article
              key={ing.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group bg-[#FAF7F2] border border-[#E2D9CC] flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-[#EFE9E0] overflow-hidden border-b border-[#E2D9CC]">
                  <ProductArtwork
                    imageUrl={ing.imageUrl}
                    imageCrop={ing.imageCrop}
                    name={ing.name}
                    className="w-full h-full"
                    imageClassName="group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 pb-3">
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#B6945A] font-medium mb-1">
                    {ing.role}
                  </p>
                  <h3 className="font-serif text-2xl text-[#221F1D] mb-1">
                    {ing.name}
                  </h3>
                  <p className="text-xs text-[#665F58] mb-3">{ing.origin}</p>
                  <p className="text-sm text-[#3F3A35] leading-relaxed">
                    {ing.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-3">
                <button
                  type="button"
                  onClick={() => onExploreIngredient(ing.searchKey)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#221F1D] hover:text-[#5E6D5B] transition-colors cursor-pointer"
                >
                  <span>Browse Formulas with {ing.searchKey}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
