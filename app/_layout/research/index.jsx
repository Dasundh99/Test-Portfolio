'use client';

import { useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';

import { ParallaxFade, ParallaxReveal } from '@/components';

const researchAreas = [
  {
    number: '01',
    category: 'Material Exploration',
    title: 'Textile & Material',
    description:
      'Investigating the expressive and functional potential of fabrics through close study of texture, structure, hand feel, surface treatment and material behaviour. This research combines experimental textile development with contemporary fashion practice to explore how form, comfort and performance can emerge from thoughtful material selection and innovative construction.',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580877/tri-vo-ItwNHDcO590-unsplash.jpg',
    imageAlt: 'Textile and material exploration',
  },
  {
    number: '02',
    category: 'Heritage & Identity',
    title: 'Culture & Tradition',
    description:
      'Examining cultural heritage and the knowledge embedded in traditional craftsmanship, from inherited making processes and symbolic motifs to the communities that sustain them. The research considers how indigenous techniques and local narratives can be interpreted respectfully in contemporary fashion, creating meaningful dialogue between tradition, identity and modern creative expression.',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580877/anthony-tran-3Xkms-gMvZg-unsplash.jpg',
    imageAlt: 'Traditional textile craftsmanship',
  },
  {
    number: '03',
    category: 'Fashion Perspectives',
    title: 'Fashion & Visual Culture',
    description:
      'Investigating the relationship between fashion, imagery and society by examining how visual identities are constructed and communicated across dress, media and public life. The research explores contemporary aesthetics, social perspectives and evolving modes of self-expression, asking how garments and visual narratives reflect culture while also challenging conventions and shaping new ways of seeing.',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787580875/ionela-mat-wh6ZDpz65cI-unsplash.jpg',
    imageAlt: 'Contemporary fashion visual culture',
  },
  {
    number: '04',
    category: 'Responsible Design',
    title: 'Sustainable Practice',
    description:
      'Exploring responsible approaches to fashion through sustainable material choices, circular design thinking and the creative reuse of textiles. This area of research considers resource-conscious development from initial concept to finished garment, evaluating waste reduction, material longevity and local production opportunities that can support more ethical and environmentally aware fashion practice.',
    image:
      'https://res.cloudinary.com/d2kn5xts/image/upload/v1787821876/pexels-ketut-subiyanto-4965010.jpg',
    imageAlt: 'Sustainable fashion materials',
  },
];

const publications = [
  {
    year: '2026',
    type: 'Research Publication',
    title: 'Publication Title One',
    description:
      'Contemporary fashion practice, material development and creativity within emerging design approaches. This publication examines how experimental textile processes, visual research and cultural influences can inform more thoughtful fashion outcomes, with attention to the relationship between concept, material choice and construction.',
  },
  {
    year: '2025',
    type: 'Academic Research',
    title: 'Publication Title Two',
    description:
      'An interdisciplinary study of textile, cultural and material practices in fashion design. The research brings together observations from heritage, craftsmanship and contemporary visual culture to consider how traditional knowledge and innovative design methods can be critically connected across evolving academic and creative contexts.',
  },
];

export function Research() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeResearch = researchAreas[activeIndex];

  return (
    <section className='relative w-full overflow-hidden bg-neutral-50 py-8 text-black md:py-10'>
      <div className='container'>
        {/* INTRO */}
        <header className='mb-6 grid gap-4 md:grid-cols-[1.2fr_.8fr] md:items-end md:gap-2'>
          <div>
            <ParallaxFade>
              <span className='mb-1 block text-[9px] uppercase tracking-[0.2em] text-black/40'>
                Research & Publications
              </span>
            </ParallaxFade>

            <ParallaxFade>
              <h2 className='section-heading max-w-4xl overflow-visible py-[0.08em]'>
                <ParallaxReveal paragraph='Inquiry that informs practice.' />
              </h2>
            </ParallaxFade>
          </div>

          <ParallaxFade>
            <p className='max-w-sm pb-1 text-[10px] leading-[1.65] text-black/50 md:justify-self-end'>
              Exploring materials, cultural perspectives, and sustainable
              approaches that shape contemporary fashion and design.
            </p>
          </ParallaxFade>
        </header>

        {/* RESEARCH EXPLORER */}
        <div>
          {/* EDITORIAL RESEARCH NAVIGATION */}
          <div className='mb-7 grid grid-cols-2 sm:grid-cols-4'>
            {researchAreas.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <button
                  key={item.number}
                  type='button'
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className='group relative flex min-h-[76px] flex-col items-start justify-center gap-2 border-b border-black/10 p-3 text-left transition-colors duration-300 first:pl-0 sm:px-4'
                >
                  <span
                    className={`text-[19px] font-light leading-none -tracking-wider transition-colors duration-300 ${
                      isActive
                        ? 'text-black'
                        : 'text-black/25 group-hover:text-black/65'
                    }`}
                  >
                    {item.number}
                  </span>

                  <span
                    className={`text-[10px] tracking-tight transition-colors duration-300 ${
                      isActive
                        ? 'text-black'
                        : 'text-black/45 group-hover:text-black/80'
                    }`}
                  >
                    {item.title}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId='research-active-indicator'
                      className='absolute inset-x-0 -bottom-px h-[2px] bg-black'
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* SELECTED RESEARCH */}
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeResearch.number}
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -7 }}
              transition={{ duration: 0.25 }}
              className='mx-auto grid w-full max-w-5xl place-items-center gap-5 sm:grid-cols-[0.85fr_1.15fr] sm:justify-items-stretch md:gap-8 lg:gap-10'
            >
              {/* IMAGE */}
              <div className='relative aspect-[3/2] w-full self-center overflow-hidden rounded-xl bg-neutral-200'>
                <Image
                  src={activeResearch.image}
                  alt={activeResearch.imageAlt}
                  fill
                  sizes='(max-width: 640px) 100vw, 42vw'
                  className='object-cover transition-transform duration-700 hover:scale-[1.025]'
                />
              </div>

              {/* DESCRIPTION */}
              <div className='flex min-w-0 flex-col justify-center self-center py-1 sm:py-3'>
                <div className='mb-3 flex items-center gap-2'>
                  <span className='text-[9px] tracking-wide text-black/35'>
                    {activeResearch.number}
                  </span>

                  <span className='text-[9px] uppercase tracking-[0.18em] text-black/45'>
                    {activeResearch.category}
                  </span>
                </div>

                <h3 className='max-w-lg text-[24px] font-normal leading-[1.1] tracking-[-0.045em] md:text-[28px] lg:text-[32px]'>
                  {activeResearch.title}
                </h3>

                <p className='mt-4 max-w-xl text-[11px] leading-[1.85] text-black/55 md:text-[12px]'>
                  {activeResearch.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* PUBLICATIONS */}
        <div className='mt-8'>
          <div className='mb-3 flex items-center justify-between'>
            <h3 className='text-[10px] uppercase tracking-[0.2em]'>
              Selected Publications
            </h3>

            <span className='text-[9px] text-black/35'>2025 — 2026</span>
          </div>

          <div className='divide-y divide-black/10 border-y border-black/10'>
            {publications.map((publication, index) => (
              <motion.article
                key={publication.title}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className='group grid gap-2 py-4 sm:grid-cols-[55px_140px_minmax(0,1fr)] sm:gap-5'
              >
                <span className='pt-0.5 text-[10px] text-black/35'>
                  {publication.year}
                </span>

                <span className='text-[8px] uppercase leading-normal tracking-[0.14em] text-black/40'>
                  {publication.type}
                </span>

                <div className='min-w-0'>
                  <h4 className='mt-0.5 text-[13px] font-normal tracking-tight transition-colors group-hover:text-black/55'>
                    {publication.title}
                  </h4>

                  <p className='mt-2 max-w-3xl text-[10px] leading-[1.7] text-black/45 sm:text-[11px]'>
                    {publication.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
