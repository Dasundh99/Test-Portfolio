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

  const repeatedFirst = [
    ...projectOptions.first,
    ...projectOptions.first,
    ...projectOptions.first,
  ];
  const repeatedSecond = [
    ...projectOptions.second,
    ...projectOptions.second,
    ...projectOptions.second,
  ];

  const firstSlider = repeatedFirst.map(({ type, source }, index) => (
    <ProjectSlider
      key={`first-${source}-${index}`}
      type={type}
      source={source}
    />
  ));

  const secondSlider = repeatedSecond.map(({ type, source }, index) => (
    <ProjectSlider
      key={`second-${source}-${index}`}
      type={type}
      source={source}
    />
  ));

  return (
    <section
      ref={containerRef}
      className='relative z-10 overflow-hidden bg-neutral-50 pb-5 pt-3 sm:pb-6 sm:pt-4 md:pb-8 md:pt-5'
    >
      <div className='grid items-center'>
        {/* PROJECT SLIDERS */}

        <div className='relative bg-neutral-50 py-2 md:py-3'>
          {/* FIRST ROW */}

          <motion.div
            className='mb-2 flex w-max gap-2 md:mb-3 md:gap-3'
            style={{
              x: transformX1,
            }}
          >
            {firstSlider}
          </motion.div>

          {/* SECOND ROW */}

          <motion.div
            className='flex w-max gap-2 md:gap-3'
            style={{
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
