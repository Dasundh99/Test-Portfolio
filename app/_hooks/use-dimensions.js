'use client';

import { useEffect, useRef } from 'react';

/**
 * Naive implementation - in reality would want to attach
 * a window or resize listener. Also use state/layoutEffect instead of ref/effect
 * if this is important to know on initial client render.
 * It would be safer to  return null for unmeasured states.
 */
export function useDimensions() {
  const dimensions = useRef({ width: 0, height: 0 });

  useEffect(() => {
    const zoom =
      Number.parseFloat(getComputedStyle(document.documentElement).zoom) || 1;

    dimensions.current.width = window.innerWidth / zoom;
    dimensions.current.height = window.innerHeight / zoom;
  }, []);

  return dimensions.current;
}
