'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Balancer from 'react-wrap-balancer';

import { ParallaxFade, ParallaxReveal } from '@/components';

export function Description() {
  return (
    <article className='container relative py-16 md:py-20 lg:py-24'>
      <div className='grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] lg:items-center lg:gap-16'>
        {/* LEFT — IMAGE */}
        <div className='w-full'>
          <ParallaxFade>
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className='
                group
                relative
                mx-auto
                aspect-[4/5]
                max-h-[440px]
                w-full
                max-w-[360px]
                overflow-hidden
                rounded-2xl
                bg-black/5
                md:max-h-[500px]
                md:max-w-[400px]
                lg:ml-0
              '
            >
              <img
                src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787580877/anthony-tran-3Xkms-gMvZg-unsplash.jpg'
                alt='Fashion design portrait'
                className='
                  absolute
                  inset-0
                  size-full
                  object-cover
                  transition-transform
                  duration-1000
                  ease-out
                  group-hover:scale-[1.04]
                '
              />

              <div className='absolute inset-0 bg-black/[0.04]' />
            </motion.div>
          </ParallaxFade>
        </div>

        {/* RIGHT — CONTENT */}
        <div className='flex flex-col lg:py-8'>
          {/* SECTION LABEL */}
          <ParallaxFade>
            <p className='mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-black/40'>
              Fashion design · Research · Education
            </p>
          </ParallaxFade>

          {/* HEADING */}
          <ParallaxFade>
            <h2
              className='
                max-w-2xl
                overflow-visible
                py-[0.08em]
                text-[clamp(2.75rem,4.5vw,4rem)]
                leading-[0.98]
                tracking-[-0.03em]
                text-black
              '
            >
              <ParallaxReveal paragraph='Fashion, culture & craft' />
            </h2>
          </ParallaxFade>

          {/* MAIN DESCRIPTION */}
          <ParallaxFade>
            <Balancer
              as='p'
              className='
                mt-7
                max-w-xl
                text-[15px]
                font-normal
                leading-[1.75]
                text-black/70
                md:mt-8
              '
            >
              I am a fashion designer, researcher and educator exploring how
              clothing connects identity, culture and material. My practice
              brings traditional influences into conversation with contemporary
              design.
              <br />
              <br />
              Through textiles, surface design and craftsmanship, I develop
              thoughtful visual work while encouraging experimentation and
              critical thinking in the classroom.
            </Balancer>
          </ParallaxFade>

          {/* BOTTOM AREA */}
          <div className='mt-9 flex flex-col gap-6 border-t border-black/10 pt-6 sm:flex-row sm:items-end sm:justify-between md:mt-11'>
            {/* SUPPORTING TEXT */}
            <ParallaxFade>
              <div>
                <span className='mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-black/60'>
                  More about my work
                </span>

                <p className='max-w-[280px] text-xs leading-[1.65] text-black/55'>
                  Read about my background, creative journey and approach to
                  design.
                </p>
              </div>
            </ParallaxFade>

            {/* ABOUT ME BUTTON */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                ease: 'easeOut',
              }}
              className='flex shrink-0 justify-start'
            >
              <Link
                href='/about'
                className='
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-border/60
                  px-4
                  py-2.5
                  text-[10px]
                  uppercase
                  tracking-[0.18em]
                  transition-colors
                  duration-300
                  hover:bg-foreground
                  hover:text-background
                '
              >
                <span>About Me</span>
                <ArrowRight
                  size={13}
                  strokeWidth={1.5}
                  className='transition-transform duration-300 group-hover:-translate-x-1'
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
