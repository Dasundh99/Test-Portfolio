'use client';

import { useEffect, useState } from 'react';

import { MagneticButton } from '@/components';
import { cn } from '@/utils';

import classes from './index.module.css';

/**
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {import('react').Dispatch<SetStateAction<boolean>>} props.handleOpen
 */
export function OffcanvasToggle({ isOpen, handleOpen }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const visible = window.scrollY > 24;

      setIsVisible(visible);

      if (!visible) {
        handleOpen(false);
      }
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
    };
  }, [handleOpen]);

  if (!isVisible && !isOpen) {
    return null;
  }

  return (
    <div className={classes.wrapper}>
      <MagneticButton
        size='default'
        variant='ghost'
        className='size-11 min-h-11 border border-white/20 bg-foreground p-0 text-white before:bg-transparent after:bg-transparent hover:border-white/40'
        onClick={() => handleOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        <span
          className={cn([classes.burger], [isOpen && classes.burgerActive])}
        />
      </MagneticButton>
    </div>
  );
}
