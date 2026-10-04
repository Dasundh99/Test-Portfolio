'use client';

import { motion } from 'framer-motion';

import { ParallaxFade, ParallaxReveal } from '@/components';

const publications = [
  {
    year: '2026',
    type: 'Research Publication',
    title: 'Publication Title One',
    description:
      'An exploration of contemporary fashion practice, material development and design research, examining the relationship between creativity, craftsmanship and emerging approaches.',
    points: [
      'Key research finding or contribution.',
      'Important observation or research outcome.',
      'Relevance to contemporary fashion practice.',
    ],
  },
  {
    year: '2025',
    type: 'Academic Research',
    title: 'Publication Title Two',
    description:
      'A study investigating textile, cultural and material practices through an interdisciplinary fashion design perspective.',
    points: [
      'Research methodology and approach.',
      'Material and textile investigation.',
      'Cultural and contextual exploration.',
      'Major research finding.',
    ],
  },
];

export function Publications() {
  return (
    <article className='container relative py-10 md:py-14 lg:py-20'>
      {/* INTRO */}
      <div className='mb-12 grid grid-cols-1 gap-8 lg:mb-16 lg:grid-cols-[38%_62%] lg:gap-16'>
        <div>
          <ParallaxFade>
            <span className='block text-[10px] uppercase tracking-[0.22em] text-black/40'>
              Research & Publications
            </span>
          </ParallaxFade>
        </div>

        <div>
          <ParallaxFade>
            <h2 className='max-w-4xl overflow-visible py-2 text-[clamp(3rem,6vw,5rem)] uppercase leading-[0.9] tracking-[-0.055em] text-black'>
              <ParallaxReveal paragraph='Publications' />
            </h2>
          </ParallaxFade>

          <ParallaxFade>
            <p className='mt-5 max-w-xl text-[13px] leading-[1.7] text-black/55 md:text-[14px]'>
              Selected academic and research work exploring fashion, textiles,
              materials, culture and contemporary design practice.
            </p>
          </ParallaxFade>
        </div>
      </div>

      {/* FEATURE IMAGE */}
      <ParallaxFade>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className='group relative mb-14 h-[38vh] min-h-[280px] overflow-hidden md:h-[48vh] lg:mb-20 lg:h-[55vh]'
        >
          <img
            src='https://res.cloudinary.com/d2kn5xts/image/upload/v1791125012/gio-gix-GVpYBWGayjw-unsplash_1.jpg'
            alt='Publication research'
            className='duration-[1200ms] absolute inset-0 size-full object-cover grayscale-[15%] transition-transform ease-out group-hover:scale-[1.025]'
          />

          <div className='absolute inset-0 bg-black/[0.08]' />

          <div className='absolute bottom-5 left-5 md:bottom-8 md:left-8'>
            <span className='text-[9px] uppercase tracking-[0.2em] text-white/70'>
              Academic Research
            </span>
          </div>
        </motion.div>
      </ParallaxFade>

      {/* PUBLICATION LIST */}
      <div>
        {publications.map((publication, index) => (
          <motion.article
            key={publication.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className='group border-b border-black/10 py-7 md:py-9'
          >
            <div className='grid grid-cols-[42px_1fr] gap-4 md:grid-cols-[70px_1fr_30%] md:gap-8'>
              {/* NUMBER */}
              <div className='pt-1'>
                <span className='text-[10px] tracking-[0.15em] text-black/35'>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* MAIN CONTENT */}
              <div>
                <div className='mb-2 flex flex-wrap items-center gap-x-4 gap-y-1'>
                  <span className='text-[9px] uppercase tracking-[0.18em] text-black/40'>
                    {publication.type}
                  </span>

                  <span className='text-[9px] tracking-[0.15em] text-black/30'>
                    {publication.year}
                  </span>
                </div>

                <h3 className='max-w-3xl text-[clamp(1.35rem,2.3vw,2rem)] leading-[1.05] tracking-[-0.035em] text-black transition-transform duration-500 group-hover:translate-x-1'>
                  {publication.title}
                </h3>

                <p className='mt-4 max-w-2xl text-[13px] leading-[1.7] text-black/55 md:text-[14px]'>
                  {publication.description}
                </p>
              </div>

              {/* CONTRIBUTIONS */}
              <div className='mt-5 md:mt-0'>
                <span className='mb-3 block text-[9px] uppercase tracking-[0.18em] text-black/35'>
                  Key Areas
                </span>

                <div className='space-y-2'>
                  {publication.points.map((point, pointIndex) => (
                    <motion.div
                      key={pointIndex}
                      initial={{ opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: pointIndex * 0.05,
                      }}
                      className='flex gap-2 text-[11px] leading-normal text-black/50'
                    >
                      <span className='mt-[5px] size-[3px] shrink-0 rounded-full bg-black/30' />

                      <span className='transition-colors duration-300 group-hover:text-black/65'>
                        {point}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </article>
  );
}
