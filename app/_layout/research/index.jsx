'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';

import { ParallaxFade, ParallaxReveal } from '@/components';

const researchItems = [
  {
    number: '01',
    title: 'Textile & Material Exploration',
    description:
      'An exploration of textiles, surface qualities, textures, and material behaviour within fashion design. This research examines how fabrics and construction techniques influence the visual identity, functionality, movement, and expression of a garment.',
    tag: 'Material Study',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
  {
    number: '02',
    title: 'Cultural & Traditional Influences',
    description:
      'Research into traditional clothing, cultural symbolism, craftsmanship, and regional dress practices, exploring how cultural references can be interpreted through contemporary fashion.',
    tag: 'Cultural Research',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
  {
    number: '03',
    title: 'Contemporary Fashion & Visual Culture',
    description:
      'An investigation into contemporary fashion movements, emerging aesthetics, and visual culture, examining how social change, technology, and media influence modern fashion design.',
    tag: 'Visual Culture',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
  {
    number: '04',
    title: 'Sustainable Design Practices',
    description:
      'Research focused on sustainable approaches to fashion design, including responsible material selection, textile waste reduction, reuse, and conscious production methods.',
    tag: 'Sustainability',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
];

export function Research() {
  return (
    <article className='relative w-full overflow-hidden bg-neutral-50 py-10 text-black sm:py-12 lg:py-14'>
      <div className='container'>
        {/* Section Header */}
        <header className='mb-8 grid grid-cols-1 gap-3 md:mb-10 md:grid-cols-2 md:items-end'>
          <div>
            <ParallaxFade>
              <span className='text-[10px] uppercase tracking-[0.2em] text-black/45'>
                Fashion · Culture · Material
              </span>
            </ParallaxFade>

            <ParallaxFade>
              <h2 className='section-heading mt-1 overflow-visible py-1'>
                <ParallaxReveal paragraph='Research' />
              </h2>
            </ParallaxFade>
          </div>

          <ParallaxFade>
            <p className='max-w-lg text-[13px] leading-[1.75] text-black/60 md:ml-auto md:pb-2 md:text-sm'>
              My research explores the relationship between materials, cultural
              heritage, visual culture and sustainability, connecting academic
              inquiry with contemporary fashion practice.
            </p>
          </ParallaxFade>
        </header>

        {/* Research List */}
        <div className='grid grid-cols-1 gap-x-10 md:grid-cols-2 md:gap-x-12'>
          {researchItems.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className='group flex min-w-0 gap-4 border-t border-black/10 py-5 sm:gap-5'
            >
              {/* Content */}
              <div className='flex min-w-0 flex-1 flex-col'>
                <div className='mb-2 flex items-center gap-3'>
                  <span className='text-[10px] tracking-[0.12em] text-black/35'>
                    {item.number}
                  </span>

                  <span className='h-px w-5 bg-black/20' />

                  <span className='text-[9px] uppercase tracking-[0.15em] text-black/50'>
                    {item.tag}
                  </span>
                </div>

                <ParallaxFade>
                  <h3 className='max-w-sm overflow-visible py-1 text-[17px] font-medium leading-[1.2] tracking-[-0.035em] sm:text-lg'>
                    <ParallaxReveal paragraph={item.title} />
                  </h3>
                </ParallaxFade>

                <Balancer
                  as='p'
                  className='mt-2 text-[11px] leading-[1.75] text-black/60 sm:text-xs'
                >
                  {item.description}
                </Balancer>
              </div>

              {/* Compact Thumbnail */}
              <div className='relative mt-6 aspect-[4/5] w-[88px] shrink-0 overflow-hidden bg-neutral-200 sm:w-[105px]'>
                <img
                  src={item.image}
                  alt={item.title}
                  loading='lazy'
                  className='size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105'
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </article>
  );
}
