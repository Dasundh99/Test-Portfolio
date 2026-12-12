'use client';

import { useRef } from 'react';

import { motion } from 'framer-motion';

import { projectOptions } from '@/data';
import { useProjectSlider } from '@/hooks';

import { ProjectSlider } from './slider';

export function Project() {
  /** @type {import('react').MutableRefObject<HTMLElement>} */
  const containerRef = useRef(null);

  const { transformX1, transformX2 } = useProjectSlider(containerRef);

  const firstSlider = projectOptions.first.map(({ type, source }, index) => (
    <ProjectSlider key={`${source}-${index}`} type={type} source={source} />
  ));

  const secondSlider = projectOptions.second.map(({ type, source }, index) => (
    <ProjectSlider key={`${source}-${index}`} type={type} source={source} />
  ));

  return (
    <section
      ref={containerRef}
      className='relative z-10 overflow-hidden pb-5 pt-8 sm:pb-6 sm:pt-10 md:pb-8 md:pt-12'
    >
      <div className='grid items-center'>
        {/* PROJECT SLIDERS */}

        <div className='relative bg-background py-2 md:py-3'>
          {/* FIRST ROW */}

          <motion.div
            className='mb-2 flex gap-2 md:mb-3 md:gap-3'
            style={{
              width: '120vw',
              x: transformX1,
            }}
          >
            {firstSlider}
          </motion.div>

          {/* SECOND ROW */}

          <motion.div
            className='flex gap-2 md:gap-3'
            style={{
              width: '120vw',
              x: transformX2,
            }}
          >
            {secondSlider}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
