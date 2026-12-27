'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Balancer from 'react-wrap-balancer';

import { ParallaxFade, ParallaxReveal } from '@/components';

export function Description() {
  return (
    <article className='section-spacing relative w-full overflow-hidden bg-neutral-50 py-10'>
      <div className='container'>
        <div className='grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-8'>
          {/* LEFT — IMAGE */}
          <div className='order-2 w-full lg:order-1'>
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
                  group relative mx-auto aspect-[4/5]
                  max-h-[440px] w-full max-w-none
                  overflow-hidden rounded-2xl bg-black/5
                  md:max-h-[500px] md:max-w-none
                  lg:ml-0
                '
              >
                <Image
                  src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787580877/tri-vo-ItwNHDcO590-unsplash.jpg'
                  alt='Fashion design portrait'
                  fill
                  sizes='(min-width: 1024px) 55vw, 100vw'
                  className='
                    absolute inset-0 size-full object-cover
                    transition-transform duration-1000 ease-out
                    group-hover:scale-[1.04]
                  '
                />

                <div className='absolute inset-0 bg-black/[0.04]' />
              </motion.div>
            </ParallaxFade>
          </div>

          {/* RIGHT — CONTENT */}
          <div className='order-1 flex flex-col lg:order-2 lg:py-4'>
            {/* INTRODUCTION */}
            <ParallaxFade>
              <div className='mb-5 flex items-center gap-3'>
                <span className='size-1.5 rounded-full bg-black/50' />

                <p className='section-eyebrow font-medium uppercase text-black/40'>
                  Fashion design · Research · Education
                </p>
              </div>
            </ParallaxFade>

            {/* HEADING */}
            <ParallaxFade>
              <h2 className='section-heading max-w-2xl overflow-visible py-[0.08em]'>
                <ParallaxReveal paragraph='Fashion, culture & craft' />
              </h2>
            </ParallaxFade>

            {/* DESCRIPTION */}
            <div className='mt-6 grid gap-5 md:mt-7'>
              <ParallaxFade>
                <Balancer
                  as='p'
                  className='section-copy max-w-xl font-normal text-black/70'
                >
                  I am a fashion designer, researcher and educator exploring how
                  clothing connects identity, culture and material. My practice
                  brings traditional influences into conversation with
                  contemporary design.
                </Balancer>
              </ParallaxFade>

              <ParallaxFade>
                <Balancer
                  as='p'
                  className='section-copy max-w-xl font-normal text-black/55'
                >
                  Through textiles, surface design and craftsmanship, I develop
                  thoughtful visual work while encouraging experimentation and
                  critical thinking in the classroom.
                </Balancer>
              </ParallaxFade>
            </div>

            {/* CREATIVE FOCUS */}
            <ParallaxFade>
              <div className='mt-7 flex flex-wrap gap-x-7 gap-y-3 border-t border-black/10 pt-5'>
                {[
                  'Creative Practice',
                  'Material Exploration',
                  'Design Research',
                ].map((item, index) => (
                  <span
                    key={item}
                    className='flex items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-black/50'
                  >
                    <span className='text-black/25'>0{index + 1}</span>
                    {item}
                  </span>
                ))}
              </div>
            </ParallaxFade>

            {/* BOTTOM AREA */}
            <div className='mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between'>
              {/* SUPPORTING TEXT */}
              <ParallaxFade>
                <div>
                  <span className='section-eyebrow mb-2 block font-medium uppercase text-black/60'>
                    More about my work
                  </span>

                  <p className='section-card-copy max-w-[280px] text-black/55'>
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
                    professional-button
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
      </div>
    </article>
  );
}
