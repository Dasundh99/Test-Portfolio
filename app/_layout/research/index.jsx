'use client';

import { motion } from 'framer-motion';

import { ParallaxFade, ParallaxReveal } from '@/components';

const researchAreas = [
  {
    number: '01',
    title: 'Textile & Material',
    description:
      'How fabrics, texture, construction, and material behaviour shape fashion.',
  },
  {
    number: '02',
    title: 'Culture & Tradition',
    description:
      'How cultural references and traditional craft can inform contemporary work.',
  },
  {
    number: '03',
    title: 'Fashion & Visual Culture',
    description:
      'How aesthetics and social change influence modern fashion practice.',
  },
  {
    number: '04',
    title: 'Sustainable Practice',
    description:
      'How responsible materials, reuse, and waste reduction shape design.',
  },
];

const publications = [
  {
    year: '2026',
    type: 'Research publication',
    title: 'Publication Title One',
    description:
      'Contemporary fashion practice, material development, and creativity within emerging design approaches.',
  },
  {
    year: '2025',
    type: 'Academic research',
    title: 'Publication Title Two',
    description:
      'An interdisciplinary study of textile, cultural, and material practices in fashion design.',
  },
];

export function Research() {
  return (
    <section className='section-spacing w-full overflow-hidden bg-neutral-50 text-black'>
      <div className='container'>
        <header className='grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(280px,.7fr)] md:items-end'>
          <div>
            <ParallaxFade>
              <span className='mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-black/40'>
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
            <p className='max-w-xl text-[13px] leading-[1.75] text-black/60 md:pb-1'>
              My research connects materials, cultural knowledge, visual
              culture, and sustainability with academic inquiry and contemporary
              fashion practice.
            </p>
          </ParallaxFade>
        </header>

        <div className='mt-12 lg:mt-16'>
          <div className='mb-5 flex items-baseline justify-between border-b border-black/10 pb-3'>
            <h3 className='text-[11px] font-medium uppercase tracking-[0.2em]'>
              Areas of inquiry
            </h3>
            <span className='text-[9px] uppercase tracking-[0.16em] text-black/35'>
              Research themes
            </span>
          </div>

          <div className='grid gap-px overflow-hidden rounded-xl border border-black/[0.08] bg-black/[0.08] sm:grid-cols-2 lg:grid-cols-4'>
            {researchAreas.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className='bg-white p-5'
              >
                <span className='text-[9px] tracking-[0.16em] text-black/35'>
                  {item.number}
                </span>
                <h4 className='mt-5 text-[15px] font-medium leading-tight'>
                  {item.title}
                </h4>
                <p className='mt-2 text-[11px] leading-[1.65] text-black/55'>
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className='mt-12 lg:mt-16'>
          <div className='mb-5 flex items-baseline justify-between border-b border-black/10 pb-3'>
            <h3 className='text-[11px] font-medium uppercase tracking-[0.2em]'>
              Selected publications
            </h3>
            <span className='text-[9px] uppercase tracking-[0.16em] text-black/35'>
              2025—2026
            </span>
          </div>

          <div className='divide-y divide-black/10 border-b border-black/10'>
            {publications.map((publication, index) => (
              <motion.article
                key={publication.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className='grid gap-3 py-5 md:grid-cols-[60px_180px_minmax(0,1fr)] md:gap-6'
              >
                <span className='text-[10px] tracking-[0.14em] text-black/35'>
                  0{index + 1}
                </span>
                <div>
                  <span className='block text-[8px] uppercase tracking-[0.16em] text-black/40'>
                    {publication.type}
                  </span>
                  <span className='mt-1 block text-[10px] text-black/35'>
                    {publication.year}
                  </span>
                </div>
                <div>
                  <h4 className='text-[17px] font-medium leading-tight tracking-[-0.02em]'>
                    {publication.title}
                  </h4>
                  <p className='mt-2 max-w-2xl text-[11.5px] leading-[1.65] text-black/55'>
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
