'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';

function ContactSketch() {
  const paths = [
    'M42 58 L130 58 L130 132 L42 132 Z',
    'M42 58 L86 93 L130 58',
    'M42 132 L75 99',
    'M130 132 L97 99',
    'M86 93 L42 58',
    'M86 93 L130 58',
    'M145 38 C171 46 166 83 145 96 C126 108 114 92 126 78 C137 65 166 66 174 49',
    'M174 49 L181 43',
    'M174 49 L181 55',
  ];

  return (
    <motion.svg
      aria-hidden='true'
      viewBox='0 0 190 150'
      fill='none'
      className='pointer-events-none h-36 w-44 overflow-visible text-black/35 dark:text-white/35'
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.35 }}
    >
      {paths.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          stroke='currentColor'
          strokeWidth={index >= 7 ? 1 : 0.85}
          strokeLinecap='round'
          strokeLinejoin='round'
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: {
                duration: 1.2,
                delay: index * 0.08,
                ease: 'easeInOut',
              },
            },
          }}
        />
      ))}
      <motion.path
        d='M154 94 C140 111 125 119 108 121'
        stroke='currentColor'
        strokeWidth='0.85'
        strokeLinecap='round'
        strokeDasharray='2 5'
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 0.7,
            transition: { duration: 1, delay: 0.7 },
          },
        }}
      />
    </motion.svg>
  );
}

export function UserDetails() {
  return (
    <footer className='section-spacing w-full px-6 py-10 md:px-10 lg:px-16'>
      <div className='mx-auto w-full max-w-[1800px]'>
        {/* Main Footer */}
        <div className='grid gap-6 md:grid-cols-[1.4fr_0.6fr] md:gap-10'>
          {/* Left */}
          <div className='relative'>
            {/* Availability */}
            <div className='mb-4 flex items-center gap-3'>
              <div className='relative size-10 overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/10'>
                <Image
                  src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787580875/ionela-mat-wh6ZDpz65cI-unsplash.jpg'
                  alt='Profile'
                  fill
                  sizes='40px'
                  className='object-cover'
                />
              </div>

              <div>
                <p className='section-eyebrow font-medium uppercase text-black/40 dark:text-white/40'>
                  Available
                </p>

                <p className='section-card-copy mt-0.5 text-black/60 dark:text-white/60'>
                  For selected opportunities
                </p>
              </div>
            </div>

            {/* Heading */}
            <h2 className='section-heading max-w-4xl text-black dark:text-white'>
              Let&apos;s work
              <br />
              <span className='ml-[7vw]'>together.</span>
            </h2>

            <div className='mt-5 md:absolute md:right-4 md:top-14 md:mt-0 lg:right-12'>
              <ContactSketch />
            </div>
          </div>

          {/* Right */}
          <div className='flex flex-col justify-end md:pb-0'>
            <p className='section-copy mb-3 max-w-xs text-black/50 dark:text-white/50'>
              Have a project, collaboration, or opportunity in mind? Feel free
              to get in touch.
            </p>

            {/* Contact Links */}
            <div className='grid gap-3'>
              {/* Email */}
              <a
                href='mailto:your@email.com'
                className='group relative flex items-center justify-between overflow-hidden rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-black/10 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] md:p-6 dark:border-white/10 dark:bg-white/[0.04]'
              >
                <div>
                  <p className='section-eyebrow mb-1 font-medium uppercase text-black/35 dark:text-white/35'>
                    Email
                  </p>

                  <p className='section-card-title text-black dark:text-white'>
                    your@email.com
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.2}
                  className='text-black/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-white/50'
                />
              </a>

              {/* Phone */}
              <a
                href='tel:+1234567890'
                className='group relative flex items-center justify-between overflow-hidden rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-black/10 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] md:p-6 dark:border-white/10 dark:bg-white/[0.04]'
              >
                <div>
                  <p className='section-eyebrow mb-1 font-medium uppercase text-black/35 dark:text-white/35'>
                    Phone
                  </p>

                  <p className='section-card-title text-black dark:text-white'>
                    +1 234 567 890
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.2}
                  className='text-black/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-white/50'
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className='mt-8 flex flex-col gap-4 border-t border-black/10 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10'>
          {/* Copyright */}
          <p className='section-eyebrow uppercase text-black/35 dark:text-white/35'>
            © {new Date().getFullYear()} · All rights reserved
          </p>

          {/* Social */}
          <div className='flex items-center gap-5'>
            <a
              href='https://instagram.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Instagram'
              className='section-eyebrow group flex items-center gap-2 font-medium uppercase text-black/50 transition-colors duration-300 hover:text-black dark:text-white/50 dark:hover:text-white'
            >
              <FaInstagram
                size={13}
                className='transition-transform duration-300 group-hover:scale-110'
              />
              <span>Instagram</span>
            </a>

            <a
              href='https://facebook.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Facebook'
              className='section-eyebrow group flex items-center gap-2 font-medium uppercase text-black/50 transition-colors duration-300 hover:text-black dark:text-white/50 dark:hover:text-white'
            >
              <FaFacebookF
                size={12}
                className='transition-transform duration-300 group-hover:scale-110'
              />
              <span>Facebook</span>
            </a>

            <a
              href='https://linkedin.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='section-eyebrow group flex items-center gap-2 font-medium uppercase text-black/50 transition-colors duration-300 hover:text-black dark:text-white/50 dark:hover:text-white'
            >
              <FaLinkedinIn
                size={13}
                className='transition-transform duration-300 group-hover:scale-110'
              />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Back to Top */}
          <button
            type='button'
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className='section-eyebrow group flex items-center gap-2 self-start font-medium uppercase text-black/50 transition-colors duration-300 hover:text-black sm:self-auto dark:text-white/50 dark:hover:text-white'
          >
            Back to top
            <ArrowUpRight
              size={13}
              strokeWidth={1.2}
              className='transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
