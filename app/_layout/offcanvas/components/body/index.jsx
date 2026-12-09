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
    <MotionComponent
      className='z-40'
      variants={slideLeft}
      initial='initial'
      animate='enter'
      exit='exit'
    >
      <button
        type='button'
        aria-label='Dismiss navigation overlay'
        onClick={onClose}
        className='absolute inset-0 bg-black/20 backdrop-blur-[1px]'
      />

      <div className='absolute right-0 top-0 h-dvh h-screen w-full max-w-lg border-l border-white/10 bg-[#171717] text-white shadow-2xl'>
        <div className='relative z-10 h-full overflow-y-auto overflow-x-hidden overscroll-contain'>
          <div className='flex min-h-full flex-col justify-between gap-12 px-6 py-20 sm:px-10 sm:py-16'>
            <OffcanvasLinks />
            <OffcanvasFooter />
          </div>
        </div>
      </div>
    </MotionComponent>
  );
}
