'use client';

import Link from 'next/link';

import { socialMedias } from '@/data';

export function OffcanvasFooter() {
  const medias = socialMedias.map(({ href, title, icon: Icon }) => {
    return (
      <li key={title}>
        <Link
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={title}
          className='group flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/70 transition-colors duration-300 hover:border-white/50 hover:bg-white hover:text-black focus-visible:border-white'
        >
          {Icon && (
            <Icon
              aria-hidden='true'
              className='size-4 transition-transform duration-300 group-hover:scale-110'
            />
          )}
        </Link>
      </li>
    );
  });

  return (
    <div className='w-full border-t border-white/10 pt-5'>
      <div className='mb-4 flex items-center justify-between'>
        <span className='text-[10px] uppercase tracking-[0.18em] text-white/70'>
          Connect
        </span>
        <span className='text-[9px] uppercase tracking-[0.14em] text-white/35'>
          Follow my work
        </span>
      </div>
      <ul className='flex w-full flex-wrap items-center gap-3 sm:gap-4'>
        {medias}
      </ul>
    </div>
  );
}
