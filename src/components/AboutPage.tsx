import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, PHILOSOPHY_PILLARS } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface AboutPageProps {
  onExploreShop: () => void;
}

export function AboutPage({ onExploreShop }: AboutPageProps) {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Intro Band */}
      <section className="py-14 sm:py-20 border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-10"
          >
            <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-3">
              About ÉLORA SKIN
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#221F1D] leading-[1.1] mb-5">
              A Quiet Study in Thoughtful Skincare.
            </h1>
            <p className="text-base sm:text-lg text-[#5C554E] leading-relaxed">
              Founded as an exploration of calm beauty, ÉLORA SKIN crafts daily
              skincare essentials guided by sensory restraint, botanical
              honesty, and timeless tactile form.
            </p>
          </motion.div>

          <div className="aspect-[16/9] max-h-[520px] w-full overflow-hidden border border-[#E2D9CC] bg-[#EFE9E0]">
            <ProductArtwork
              imageUrl={HERO_IMAGE}
              name="ÉLORA SKIN travertine studio apothecary vessels"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Philosophy Narrative */}
      <section className="py-16 sm:py-20 border-b border-[#E2D9CC] bg-[#F3EDE3]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 min-h-[280px] border border-[#E2D9CC] bg-[#EFE9E0]">
            <ProductArtwork
              imageUrl="/src/assets/images/studio_amber_elixir_linen_1797249148603.jpg"
              name="ÉLORA SKIN frosted amber dropper bottle on folded ivory linen"
              className="w-full h-full"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 text-base text-[#3F3A35] leading-relaxed">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#B6945A] font-medium mb-2">
                Design Values
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221F1D] leading-snug mb-2">
                Why Less Often Feels Like More.
              </h2>
            </div>
            <p>
              Modern skincare is frequently crowded with hurried launches and
              ten-step urgency. ÉLORA SKIN begins from a gentler premise: skin
              thrives when given steady, breathable hydration and time to settle.
            </p>
            <p>
              We favour familiar botanical lipids—oat ceramides, cold-pressed
              jojoba, damask rose distillate, and non-nano mineral filters—blended
              into textures that absorb cleanly across humid summers and cool,
              dry winters alike.
            </p>
            <p>
              From frosted glass droppers to stone-matte ceramic jars, every
              vessel is proportioned to invite a slower morning and evening
              cadence without cluttering your shelf.
            </p>
          </div>
        </div>
      </section>

      {/* Four Principles */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D8CDBE] mb-12">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 sm:p-8 border-r border-b border-[#D8CDBE]"
              >
                <p className="text-xs tracking-[0.16em] text-[#B6945A] font-medium mb-3 tabular-nums">
                  {pillar.number}.
                </p>
                <h3 className="font-serif text-2xl font-normal text-[#221F1D] mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5C554E] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={onExploreShop}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#221F1D] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
