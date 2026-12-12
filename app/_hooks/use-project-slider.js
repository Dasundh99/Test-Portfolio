'use client';

import { useEffect, useState } from 'react';

import { useScroll, useTransform } from 'framer-motion';

/** @param {import('react').MutableRefObject<HTMLElement>} element */
export function useProjectSlider(element) {
  const { scrollY } = useScroll();
  const [scrollRange, setScrollRange] = useState([0, 1]);

  useEffect(() => {
    const target = element.current;

    if (!target) {
      return;
    }

    const updateScrollRange = () => {
      const bounds = target.getBoundingClientRect();
      const targetTop = bounds.top + window.scrollY;

      setScrollRange([
        targetTop - window.innerHeight,
        targetTop + bounds.height,
      ]);
    };

    updateScrollRange();
    window.addEventListener('resize', updateScrollRange);

    return () => {
      window.removeEventListener('resize', updateScrollRange);
    };
  }, [element]);

  const scrollYProgress = useTransform(scrollY, scrollRange, [0, 1]);

  const transformX1 = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const transformX2 = useTransform(scrollYProgress, [0, 1], [-250, 0]);

  return { transformX1, transformX2 };
}
