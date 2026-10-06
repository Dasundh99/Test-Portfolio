'use client';

import { motion } from 'framer-motion';
import Balancer from 'react-wrap-balancer';

import { ParallaxFade, ParallaxReveal } from '@/components';

const researchItems = [
  {
    number: '01',
    title: 'Textile & Material Exploration',
    description:
      'An exploration of textiles, surface qualities, textures, and material behaviour within fashion design. This research examines how different fabrics and construction techniques can influence the visual identity, functionality, movement, and overall expression of a garment.',
    tag: 'Material Study',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
  {
    number: '02',
    title: 'Cultural & Traditional Influences',
    description:
      'Research into traditional clothing, cultural symbolism, craftsmanship, and regional dress practices. The study considers how cultural references can be thoughtfully interpreted through contemporary fashion while preserving their visual and contextual significance.',
    tag: 'Cultural Research',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
  {
    number: '03',
    title: 'Contemporary Fashion & Visual Culture',
    description:
      'An investigation into contemporary fashion movements, emerging aesthetics, and visual culture. This research explores how social change, technology, media, and evolving consumer perspectives influence modern fashion design and creative direction.',
    tag: 'Visual Culture',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
  {
    number: '04',
    title: 'Sustainable Design Practices',
    description:
      'Research focused on sustainable approaches to fashion design, including responsible material selection, textile waste reduction, reuse, and conscious production methods. The study explores how sustainability can become an integral part of the creative and design development process.',
    tag: 'Sustainability',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580872/freestocks-_3Q3tsJ01nc-unsplash.jpg',
  },
];

export function Research() {
  return (
    <article className='lg:py-13 relative w-full overflow-visible bg-neutral-200 py-9 text-black md:py-11'>
      <div className='container overflow-visible'>
        <div className='grid grid-cols-1 overflow-visible lg:grid-cols-[27%_73%]'>
          {/* LEFT */}
          <div className='lg:pr-12'>
            <div className='lg:sticky lg:top-24'>
              <ParallaxFade>
                <div className='mb-2'>
                  <span
                    className='
                      text-[9px]
                      uppercase
                      tracking-[0.2em]
                      text-black/35
                    '
                  >
                    Research / 01—04
                  </span>
                </div>
              </ParallaxFade>

              <ParallaxFade>
                <h2
                  className='
                    max-w-3xl
                    overflow-visible
                    py-[0.04em]
                    text-[clamp(3rem,5vw,4rem)]
                    uppercase
                    leading-none
                    tracking-[-0.04em]
                    text-black
                  '
                >
                  <ParallaxReveal paragraph='Research' />
                </h2>
              </ParallaxFade>

              <ParallaxFade>
                <Balancer
                  as='p'
                  className='
                    mt-6
                    max-w-lg
                    text-[13px]
                    leading-[1.7]
                    text-black/60
                    md:mt-7
                  '
                >
                  Research is an essential part of my creative and academic
                  practice, providing a foundation for exploring ideas,
                  developing concepts, and understanding the relationship
                  between fashion, culture, materials, and society. My research
                  process involves investigating textiles, traditional
                  craftsmanship, cultural heritage, contemporary fashion
                  movements, sustainable practices, and emerging visual
                  influences. Through observation, experimentation, and critical
                  analysis, I explore how these elements can inform new
                  approaches to design and creative expression. Research allows
                  me to connect theoretical knowledge with practical
                  experimentation, encouraging thoughtful decision-making
                  throughout the design process.
                </Balancer>
              </ParallaxFade>
            </div>
          </div>

          {/* RIGHT */}
          <div className='mt-8 lg:mt-0 lg:pl-7'>
            <div className='space-y-2'>
              {researchItems.map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={{
                    opacity: 0,
                    y: 12,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className='
                    group
                    relative
                    rounded-2xl
                    bg-white/[0.72]
                    p-4
                    transition-colors
                    duration-500
                    hover:bg-white/[0.9]
                    md:px-5
                    md:py-4
                  '
                >
                  <div
                    className='
                      grid
                      grid-cols-1
                      gap-4
                      md:grid-cols-[32px_minmax(0,1fr)_145px]
                      md:items-center
                      md:gap-5
                    '
                  >
                    {/* NUMBER */}
                    <div className='self-start pt-1'>
                      <span
                        className='
                          text-[9px]
                          tracking-[0.16em]
                          text-black/30
                        '
                      >
                        {item.number}
                      </span>
                    </div>

                    {/* TEXT */}
                    <div className='min-w-0'>
                      <span
                        className='
                          text-[7px]
                          uppercase
                          tracking-[0.2em]
                          text-black/35
                        '
                      >
                        {item.tag}
                      </span>

                      <ParallaxFade>
                        <h3
                          className='
                            mt-1.5
                            overflow-visible
                            py-[0.02em]
                            text-[clamp(1.2rem,1.8vw,1.55rem)]
                            leading-[1.05]
                            tracking-[-0.035em]
                            text-black
                          '
                        >
                          <ParallaxReveal paragraph={item.title} />
                        </h3>
                      </ParallaxFade>

                      <Balancer
                        as='p'
                        className='
                          mt-2
                          max-w-2xl
                          text-[10px]
                          leading-[1.55]
                          text-black/50
                          md:text-[11px]
                        '
                      >
                        {item.description}
                      </Balancer>
                    </div>

                    {/* IMAGE */}
                    <div
                      className='
                        relative
                        aspect-[4/3]
                        w-full
                        overflow-hidden
                        rounded-2xl
                        bg-neutral-300
                      '
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className='
                          size-full
                          object-cover
                          opacity-75
                          grayscale
                          transition-all
                          duration-700
                          ease-out
                          group-hover:scale-[1.04]
                          group-hover:opacity-100
                          group-hover:grayscale-0
                        '
                      />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
