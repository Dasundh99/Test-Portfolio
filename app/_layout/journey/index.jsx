'use client';

import { motion } from 'framer-motion';
import { FlaskConical, GraduationCap, Palette, Users } from 'lucide-react';
import Image from 'next/image';

import { ParallaxFade, ParallaxReveal } from '@/components';

const education = [
  {
    title: 'Bachelor of Design',
    detail: 'Creative foundation',
    institution: 'University of Moratuwa',
  },
  {
    title: "Master's Degree",
    detail: 'Research & inquiry',
    institution: 'University of Moratuwa',
  },
  {
    title: 'Teaching Certificate',
    detail: 'Professional practice',
    institution: 'Professional qualification',
  },
];

const experience = [
  {
    period: '2021 – 2022',
    title: 'Fashion Design Intern',
    icon: Palette,
  },
  {
    period: '2022 – 2023',
    title: 'Assistant Lecturer',
    icon: GraduationCap,
  },
  {
    period: '2023 – Present',
    title: "Master's Research Scholar",
    icon: FlaskConical,
  },
  {
    period: '2023 – Present',
    title: 'Research Student Member',
    icon: Users,
  },
  {
    period: '2024 – Present',
    title: 'Visiting Lecturer',
    icon: GraduationCap,
  },
];

const aspirations = [
  'Deepen research practice',
  'Expand teaching experience',
  'Create meaningful impact',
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

        {/* TWO-COLUMN CONTENT */}
        <div className='grid gap-10 md:grid-cols-2 md:gap-14'>
          {/* EDUCATION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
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

            <div className='grid grid-cols-1 gap-5'>
              <div className='relative aspect-[2/1] w-full overflow-hidden rounded-xl bg-neutral-100'>
                <Image
                  src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787821876/pexels-ketut-subiyanto-4965010.jpg'
                  alt='Academic and creative journey'
                  fill
                  sizes='(max-width: 768px) 100vw, 45vw'
                  className='object-cover'
                />
              </div>

              <div className='grid gap-4 sm:grid-cols-3'>
                {education.map((item, index) => (
                  <div key={item.title} className='flex items-start gap-2'>
                    <span className='pt-1 text-[9px] text-black/35'>
                      0{index + 1}
                    </span>

                    <div className='min-w-0 flex-1'>
                      <h4 className='text-[12px] font-medium tracking-tight'>
                        {item.title}
                      </h4>
                      <p className='mt-1 text-[10px] leading-relaxed text-black/45'>
                        {item.detail}
                      </p>
                      <p className='mt-2 text-[9px] font-medium leading-relaxed text-black/55'>
                        {item.institution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className='mb-6 flex items-center justify-between'>
              <h3 className='text-[11px] font-medium uppercase tracking-[0.17em]'>
                Professional Experience
              </h3>

              <span className='text-[9px] text-black/35'>2021 — Present</span>
            </div>

            <div className='space-y-2'>
              {experience.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    className='group flex items-center gap-4 rounded-sm px-3 py-4 transition-colors duration-300 hover:bg-[#f7f7f5]'
                  >
                    <div className='flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f4f4f1]'>
                      <Icon
                        size={15}
                        strokeWidth={1.4}
                        className='text-black/55'
                      />
                    </div>

                    <div className='min-w-0 flex-1'>
                      <h4 className='text-[12px] font-medium tracking-tight'>
                        {item.title}
                      </h4>

                      <span className='mt-1 block text-[9px] text-black/40'>
                        {item.period}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* LOOKING AHEAD */}
        <div className='mt-10 grid gap-6 border-t border-black/10 pt-7 md:mt-14 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-14 md:pt-8'>
          <div>
            <h3 className='mb-4 text-[11px] font-medium uppercase tracking-[0.17em]'>
              Looking Ahead
            </h3>
            <p className='max-w-md text-[20px] font-light leading-snug tracking-tight'>
              Exploring new possibilities through knowledge and creativity.
            </p>
          </div>

          {/* <div className='grid border-t border-black/10 sm:grid-cols-3 md:border-t-0'>
            {aspirations.map((item, index) => (
              <div
                key={item}
                className='border-b border-black/10 py-3 sm:border-b-0 sm:border-l sm:border-black/10 sm:px-4 md:py-0'
              >
                <span className='mb-3 block text-[8px] text-black/30'>
                  0{index + 1}
                </span>
                <span className='text-[10.5px] leading-normal text-black/55'>
                  {item}
                </span>
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}
