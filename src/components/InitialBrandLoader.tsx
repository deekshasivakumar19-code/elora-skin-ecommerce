import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandMark';

interface InitialBrandLoaderProps {
  visible: boolean;
}

export function InitialBrandLoader({ visible }: InitialBrandLoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[70] bg-[#FAF7F2] flex flex-col items-center justify-center px-6 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <BrandLogo variant="dark" showTagline size="lg" />
            <div className="mt-6 w-36 h-[1.5px] bg-[#E2D9CC] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-[#B6945A] origin-left"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
