'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Manrope } from 'next/font/google';
import Image from 'next/image';

import { ParallaxFade, ParallaxReveal } from '@/components';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500'],
});

const ease = [0.22, 1, 0.36, 1];

export function Header() {
  return (
    <header
      className={`${manrope.className} overflow-hidden bg-white text-[#171717]`}
    >
      {/* NAVIGATION */}
      <nav className='relative z-30 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16'>
        {/* BRAND */}
        <a
          href='/'
          className='text-[10px] font-medium uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-50'
        >
          DULASHI KONGAHAWATTA
        </a>

        {/* NAV LINKS */}
        <div className='flex items-center gap-7 sm:gap-10'>
          {/* ABOUT */}
          <a
            href='/about'
            className='group relative h-4 overflow-hidden text-[10px] uppercase tracking-[0.18em] text-black/60 transition-colors duration-300 hover:text-black'
          >
            <span className='ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col transition-transform duration-500 group-hover:-translate-y-4'>
              <span className='h-4'>About</span>
              <span className='h-4'>About</span>
            </span>
          </a>

          {/* CONTACT */}
          <a
            href='/contact'
            className='group flex items-center gap-3 rounded-full bg-[#f3f3f1] py-2 pl-4 pr-2 transition-all duration-500 hover:bg-black'
          >
            <span className='text-[10px] uppercase tracking-[0.18em] text-black transition-colors duration-300 group-hover:text-white'>
              Contact
            </span>

            <span className='flex size-7 items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:rotate-45'>
              <Mail size={14} strokeWidth={1.5} className='text-black' />
            </span>
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className='relative mx-auto max-w-[1800px] px-6 pb-8 pt-4 sm:px-10 lg:px-16 lg:pb-10 lg:pt-5'>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-stretch md:gap-10 lg:gap-16'>
          {/* LEFT CONTENT */}
          <div className='flex flex-col justify-center'>
            <div className='flex flex-col justify-center'>
              {/* GREETING */}
              <ParallaxFade>
                <p className='mb-4 text-[12px] font-light tracking-[0.08em] text-black/50 sm:text-sm'>
                  <ParallaxReveal paragraph="Hello, I'm" />
                </p>
              </ParallaxFade>

              {/* NAME */}
              <div>
                <h1 className='text-[clamp(4.5rem,10vw,9.5rem)] font-extralight uppercase leading-[0.78] tracking-[-0.09em]'>
                  <ParallaxReveal paragraph='Dulashi' />
                </h1>

                <div className='mt-3 overflow-hidden'>
                  <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.35, ease }}
                    className='text-[clamp(1.15rem,3vw,2.6rem)] font-extralight uppercase leading-none tracking-[0.06em] text-black/45'
                  >
                    Kongahawatta
                  </motion.p>
                </div>
              </div>

              {/* IDENTITY */}
              <ParallaxFade>
                <div className='mt-8 border-l border-black/20 pl-5'>
                  <p className='text-[10px] font-medium uppercase tracking-[0.2em]'>
                    Fashion Educator
                  </p>

                  <p className='mt-2 text-[10px] font-light uppercase tracking-[0.2em] text-black/50'>
                    Researcher & Designer
                  </p>
                </div>
              </ParallaxFade>

              {/* DESCRIPTION */}
              <ParallaxFade>
                <p className='mt-6 max-w-[390px] text-[12px] font-light leading-[1.9] tracking-[0.015em] text-black/60 sm:text-[13px]'>
                  Exploring the relationship between creative practice,
                  knowledge, culture, materials, and contemporary fashion
                  through education, research, and design.
                </p>
              </ParallaxFade>
            </div>

            {/* LOCATION */}
            <div className='mt-8'>
              <p className='text-[9px] uppercase tracking-[0.2em] text-black/40'>
                Based in
              </p>

              <p className='mt-1.5 text-[10px] uppercase tracking-[0.15em]'>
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
              className='relative h-[380px] w-full overflow-hidden bg-[#eeede9] sm:h-[460px] md:h-[540px] lg:h-[580px]'
            >
              <Image
                src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787821876/pexels-ketut-subiyanto-4965010.jpg'
                alt='Fashion design and creative practice'
                fill
                priority
                sizes='(max-width: 768px) 100vw, 55vw'
                className='duration-[1800ms] object-cover object-center transition-transform hover:scale-[1.035]'
              />
            </motion.div>
          </div>
        </div>
      </section>
    </header>
  );
}
