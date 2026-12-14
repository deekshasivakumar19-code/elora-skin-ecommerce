import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';

interface HeroSectionProps {
  onShopNow: () => void;
  onDiscoverStory: () => void;
}

export function HeroSection({ onShopNow, onDiscoverStory }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.3]);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] flex items-end overflow-hidden bg-[#2A2520]"
    >
      {/* Parallax Campaign Photography */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 -top-6 -bottom-12 will-change-transform"
      >
        <img
          src={HERO_IMAGE}
          alt="ÉLORA SKIN amber and frosted glass botanical skincare vessels resting on warm travertine stone in morning sunlight"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Slow Ambient Sunlight Drift */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.22, 0.36, 0.22],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-radial from-[#E6CCA0]/30 via-[#E6CCA0]/8 to-transparent blur-3xl"
      />

      {/* Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1D1916]/85 via-[#1D1916]/45 to-[#1D1916]/15"
      />

      {/* Editorial Foreground */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#E6DAC8] mb-4"
          >
            ÉLORA SKIN · The Art of Beautiful Skin
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-[#FAF7F2] mb-5"
          >
            Reveal Your Natural Radiance.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.16,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-base sm:text-lg text-[#EAE2D6] leading-relaxed max-w-xl mb-8"
          >
            Thoughtful botanical formulations composed in small, unhurried
            rituals—honouring skin comfort, subtle texture, and lasting calm.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onShopNow}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FAF7F2] text-[#221F1D] text-sm font-medium tracking-wide hover:bg-[#EAE1D5] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onDiscoverStory}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#FAF7F2]/55 text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#FAF7F2]/12 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              Discover Our Story
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
