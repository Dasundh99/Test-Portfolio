'use client';

import { motion } from 'framer-motion';

import { FixedOverlay } from '@/components';

import { OffcanvasFooter } from './footer';
import { OffcanvasLinks } from './links';
import { slideLeft } from './variants';

const MotionComponent = motion(FixedOverlay);

/**
 * @param {{ onClose: () => void }} props
 */
export function OffcanvasBody({ onClose }) {
  return (
    <MotionComponent className='viewport-overlay z-40'>
      <motion.button
        type='button'
        aria-label='Dismiss navigation overlay'
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className='absolute inset-0 bg-black/20 backdrop-blur-[1px]'
      />

      <motion.div
        variants={slideLeft}
        initial='initial'
        animate='enter'
        exit='exit'
        className='absolute right-0 top-0 size-full max-w-lg border-l border-white/10 bg-[#171717] text-white shadow-2xl'
      >
        <div className='relative z-10 h-full overflow-y-auto overflow-x-hidden overscroll-contain'>
          <div className='flex min-h-full flex-col justify-between gap-12 px-4 pb-6 pt-16 sm:px-6 sm:pb-6 sm:pt-14'>
            <OffcanvasLinks />
            <OffcanvasFooter />
          </div>
        </div>
      </motion.div>
    </MotionComponent>
  );
}
