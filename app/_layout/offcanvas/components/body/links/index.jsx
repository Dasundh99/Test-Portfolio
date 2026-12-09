'use client';

import { useState } from 'react';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { navItems } from '@/data';
import { cn } from '@/utils';

import { slideOut } from './variants';

export function OffcanvasLinks() {
  const pathname = usePathname();
  const [activeLink, setActiveLink] = useState(pathname);

  const items = navItems.map(({ href, title }, index) => {
    const isActive = activeLink === href;

    return (
      <motion.li
        key={href}
        className='group border-b border-white/10'
        variants={slideOut}
        custom={index}
        initial='initial'
        animate='enter'
        exit='exit'
        onPointerEnter={() => setActiveLink(href)}
      >
        <Link
          href={href}
          aria-current={pathname === href ? 'page' : undefined}
          onFocus={() => setActiveLink(href)}
          className='flex w-full items-center gap-4 py-5 sm:py-6'
        >
          <span
            className={cn(
              'w-7 shrink-0 text-[10px] tracking-[0.16em] transition-colors',
              isActive ? 'text-white/70' : 'text-white/35',
            )}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <span
            className={cn(
              'flex-1 text-[clamp(1.75rem,6vw,2.75rem)] font-medium leading-none tracking-[-0.04em] capitalize transition-colors duration-300',
              isActive ? 'text-white' : 'text-white/65 group-hover:text-white',
            )}
          >
            {title}
          </span>
          <ArrowRight
            aria-hidden='true'
            className={cn(
              'size-4 shrink-0 transition-all duration-300',
              isActive
                ? 'text-white/70'
                : 'text-white/35 group-hover:translate-x-1 group-hover:text-white',
            )}
          />
        </Link>
      </motion.li>
    );
  });

  return (
    <div className='flex flex-col'>
      <div className='mb-2 flex items-end justify-between pb-3'>
        <div>
          <p className='text-[9px] uppercase tracking-[0.2em] text-white/45'>
            Dulashi Kongahawaththa
          </p>
          <h5 className='mt-2 text-2xl font-medium tracking-[-0.04em]'>
            Explore
          </h5>
        </div>
        <span className='pb-1 text-[9px] uppercase tracking-[0.16em] text-white/40'>
          {String(navItems.length).padStart(2, '0')} links
        </span>
      </div>
      <nav aria-label='Main navigation'>
        <ul
          className='border-t border-white/10'
          onPointerLeave={() => setActiveLink(pathname)}
        >
          {items}
        </ul>
      </nav>
    </div>
  );
}
