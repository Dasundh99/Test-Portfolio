'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { ParallaxFade, ParallaxReveal } from '@/components';

const ease = [0.22, 1, 0.36, 0.6];

export function Header() {
  return (
    <header className='overflow-hidden bg-white text-[#171717]'>
      {/* NAVIGATION */}
      <nav className='container relative z-30 flex items-center justify-between py-6'>
        {/* BRAND */}
        <Link
          href='/'
          className='whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] transition-opacity duration-300 hover:opacity-60 sm:text-xs sm:tracking-[0.16em]'
        >
          <span className='sm:hidden'>DULASHI</span>
          <span className='hidden sm:inline'>DULASHI KONGAHAWATTA</span>
        </Link>

        {/* NAV LINKS */}
        <div className='flex shrink-0 items-center gap-3 sm:gap-10'>
          {/* ABOUT */}
          <Link
            href='/about'
            aria-label='About'
            className='group relative inline-flex min-h-11 items-center text-xs uppercase tracking-[0.14em] text-black/60 transition-colors duration-300 hover:text-black'
          >
            <span className='h-5 overflow-hidden'>
              <span className='flex flex-col transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5'>
                <span className='h-5'>About</span>
                <span className='h-5'>About</span>
              </span>
            </span>
          </Link>

          {/* CONTACT */}
          <Link
            href='/contact'
            aria-label='Contact'
            className='professional-button group flex size-11 min-h-11 items-center justify-center gap-2 border-0 bg-[#f3f3f1] p-2 hover:border-0 sm:w-auto sm:justify-start sm:px-3'
          >
            <span className='hidden whitespace-nowrap text-xs uppercase tracking-[0.14em] text-black transition-colors duration-300 group-hover:text-white sm:inline'>
              Contact
            </span>

            <span
              aria-hidden='true'
              className='flex size-7 items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:rotate-45'
            >
              <Mail size={14} strokeWidth={1.5} className='text-black' />
            </span>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className='section-spacing container relative py-10 pb-24'>
        <div className='grid grid-cols-1 gap-7 md:grid-cols-[0.9fr_1.1fr] md:items-stretch md:gap-10 lg:gap-16'>
          {/* LEFT CONTENT */}
          <div className='flex flex-col justify-center'>
            <div className='flex flex-col justify-center'>
              {/* GREETING */}
              <ParallaxFade>
                <p className='mb-3 text-sm font-medium tracking-[0.06em] text-black/55'>
                  <ParallaxReveal paragraph="Hello, I'm" />
                </p>
              </ParallaxFade>

              {/* NAME */}
              <div>
                <h1 className='text-[clamp(3rem,16vw,4.25rem)] font-semibold uppercase leading-[0.82] -tracking-wide md:text-[clamp(4.25rem,8.5vw,8.5rem)]'>
                  <ParallaxReveal paragraph='Dulashi' />
                </h1>

                <div className='mt-3 overflow-hidden'>
                  <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.35, ease }}
                    className='text-[clamp(1.15rem,2.5vw,2.25rem)] font-medium uppercase leading-none tracking-[0.04em] text-black/50'
                  >
                    Kongahawatta
                  </motion.p>
                </div>
              </div>

              {/* IDENTITY */}
              <ParallaxFade>
                <div className='mt-7 border-l border-black/20 pl-5'>
                  <p className='text-xs font-semibold uppercase tracking-[0.16em]'>
                    Fashion Educator
                  </p>

                  <p className='mt-2 text-xs font-normal uppercase tracking-[0.16em] text-black/55'>
                    Researcher & Designer
                  </p>
                </div>
              </ParallaxFade>

              {/* DESCRIPTION */}
              <ParallaxFade>
                <p className='mt-5 max-w-[430px] text-base font-normal leading-[1.75] text-black/65'>
                  Exploring the relationship between creative practice,
                  knowledge, culture, materials, and contemporary fashion
                  through education, research, and design.
                </p>
              </ParallaxFade>
            </div>

            {/* LOCATION */}
            <div className='mt-6'>
              <p className='text-[11px] font-medium uppercase tracking-[0.16em] text-black/45'>
                Based in
              </p>

              <p className='mt-1.5 text-xs uppercase tracking-[0.12em]'>
                Sri Lanka
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className='relative'>
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
              className='relative h-[380px] w-full overflow-hidden rounded-2xl bg-[#eeede9] shadow-sm sm:h-[460px] md:h-[540px] lg:h-[580px]'
            >
              <Image
                src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787821876/pexels-ketut-subiyanto-4965010.jpg'
                alt='Fashion design and creative practice'
                fill
                priority
                sizes='(max-width: 768px) 100vw, 55vw'
                className='object-cover object-center transition-transform [transition-duration:1800ms] hover:scale-[1.035]'
              />
            </motion.div>
          </div>
        </div>
      </section>
    </header>
  );
}
