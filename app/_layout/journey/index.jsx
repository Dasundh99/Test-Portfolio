'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FlaskConical,
  GraduationCap,
  Palette,
  Users,
} from 'lucide-react';
import Image from 'next/image';

import { ParallaxFade, ParallaxReveal } from '@/components';

const education = [
  {
    number: '01',
    title: 'Bachelor of Design',
    detail: 'Creative foundation',
    institution: 'University of Moratuwa',
  },
  {
    number: '02',
    title: "Master's Degree",
    detail: 'Research & inquiry',
    institution: 'University of Moratuwa',
  },
  {
    number: '03',
    title: 'Teaching Certificate',
    detail: 'Professional practice',
    institution: 'Professional qualification',
  },
];

const experience = [
  {
    period: '2021 – 2022',
    title: 'Fashion Design Intern',
    description:
      'Gained practical experience in fashion design, garment development and creative exploration.',
    icon: Palette,
  },
  {
    period: '2022 – 2023',
    title: 'Assistant Lecturer',
    description:
      'Supported academic activities and guided students in developing their design knowledge and creative skills.',
    icon: GraduationCap,
  },
  {
    period: '2023 – Present',
    title: "Master's Research Scholar",
    description:
      'Exploring research-driven approaches to fashion, design innovation and contemporary practices.',
    icon: FlaskConical,
  },
  {
    period: '2023 – Present',
    title: 'Research Student Member',
    description:
      'Engaging in academic research, knowledge exchange and collaborative scholarly activities.',
    icon: Users,
  },
  {
    period: '2024 – Present',
    title: 'Visiting Lecturer',
    description:
      'Delivering lectures and sharing practical and theoretical knowledge in fashion design education.',
    icon: GraduationCap,
  },
];

export function Journey() {
  return (
    <section className='section-spacing relative w-full overflow-hidden bg-white text-[#222]'>
      <div className='container'>
        {/* HEADER */}
        <div className='mb-10 grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end'>
          <div>
            <ParallaxFade>
              <span className='mb-3 block text-[9px] uppercase tracking-[0.24em] text-black/40'>
                My Journey
              </span>

              <h2 className='section-heading max-w-2xl'>
                <ParallaxReveal paragraph='A journey shaped by creativity and discovery.' />
              </h2>
            </ParallaxFade>
          </div>

          <ParallaxFade>
            <p className='max-w-md text-[12px] leading-[1.9] text-black/55 md:ml-auto md:pb-1'>
              Every stage of my journey has contributed to the way I approach
              fashion, education and creative research. From developing a
              foundation in design to exploring new ideas through teaching and
              academic practice, each experience continues to shape my
              perspective, strengthen my curiosity and inspire the work I
              pursue.
            </p>
          </ParallaxFade>
        </div>

        {/* EDUCATION & PROFESSIONAL EXPERIENCE */}
        <div className='grid gap-10 md:grid-cols-2 md:items-stretch md:gap-14'>
          {/* EDUCATION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='flex flex-col'
          >
            <div className='mb-6 flex items-center justify-between'>
              <h3 className='text-[11px] font-medium uppercase tracking-[0.17em]'>
                Education
              </h3>

              <GraduationCap
                size={17}
                strokeWidth={1.3}
                className='text-black/40'
              />
            </div>

            {/* EDUCATION IMAGE */}
            <div className='relative mb-5 aspect-[2.5/1] w-full shrink-0 overflow-hidden rounded-xl bg-neutral-100'>
              <Image
                src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787821876/pexels-ketut-subiyanto-4965010.jpg'
                alt='Academic and creative journey'
                fill
                sizes='(max-width: 768px) 100vw, 45vw'
                className='object-cover'
              />
            </div>

            {/* EDUCATION CARDS */}
            <div className='grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3'>
              {education.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className='group flex flex-col justify-between rounded-lg bg-[#f7f7f5] p-3 transition-colors duration-300 hover:bg-[#efefec]'
                >
                  <div className='flex items-center justify-between'>
                    <span className='text-[9px] tracking-wider text-black/35'>
                      {item.number}
                    </span>
                  </div>

                  <div className='mt-3'>
                    <h4 className='text-[11px] font-medium leading-snug tracking-tight'>
                      {item.title}
                    </h4>

                    <p className='mt-1 text-[9px] text-black/40'>
                      {item.detail}
                    </p>

                    <p className='mt-2 text-[9px] leading-relaxed text-black/55'>
                      {item.institution}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* PROFESSIONAL EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='flex flex-col'
          >
            <div className='mb-6 flex items-center justify-between'>
              <h3 className='text-[11px] font-medium uppercase tracking-[0.17em]'>
                Professional Experience
              </h3>

              <span className='text-[9px] text-black/35'>2021 — Present</span>
            </div>

            {/* EXPERIENCE ITEMS */}
            <div className='flex flex-1 flex-col justify-between'>
              {experience.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    className='group flex gap-3 rounded-lg px-3 py-2.5 transition-colors duration-300 hover:bg-[#f7f7f5]'
                  >
                    <div className='mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f4f4f1] transition-colors duration-300 group-hover:bg-white'>
                      <Icon
                        size={14}
                        strokeWidth={1.4}
                        className='text-black/55'
                      />
                    </div>

                    <div className='min-w-0 flex-1'>
                      <div className='flex flex-wrap items-center justify-between gap-2'>
                        <h4 className='text-[11px] font-medium tracking-tight'>
                          {item.title}
                        </h4>

                        <span className='text-[9px] text-black/40'>
                          {item.period}
                        </span>
                      </div>

                      <p className='mt-1 text-[10px] leading-[1.65] text-black/50'>
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* LOOKING AHEAD */}
        <div className='mt-12 grid gap-6 border-t border-black/10 pt-7 md:mt-14 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-14 md:pt-8'>
          <div>
            <h3 className='mb-4 text-[11px] font-medium uppercase tracking-[0.17em]'>
              Looking Ahead
            </h3>

            <p className='max-w-md text-[20px] font-light leading-snug tracking-tight'>
              Exploring new possibilities through knowledge and creativity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
