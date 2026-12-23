'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  FlaskConical,
  GraduationCap,
  Palette,
  Users,
} from 'lucide-react';

import { ParallaxFade, ParallaxReveal } from '@/components';

const education = [
  {
    title: 'Bachelor of Design',
    detail: 'Creative and academic foundation',
  },
  {
    title: "Master's Degree",
    detail: 'Research-led study and critical inquiry',
  },
  {
    title: 'Teaching Certificate',
    detail: 'Professional teaching practice',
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

const forwardItems = [
  'Deepen my research practice',
  'Expand my teaching experience',
  'Create work with meaningful impact',
];

export function Journey() {
  return (
    <section className='section-spacing w-full overflow-hidden bg-white text-black'>
      <div className='container'>
        <header className='grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(280px,.7fr)] md:items-end'>
          <div>
            <ParallaxFade>
              <span className='mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-black/40'>
                My Journey
              </span>
            </ParallaxFade>

            <ParallaxFade>
              <h2 className='section-heading max-w-4xl overflow-visible py-[0.08em]'>
                <ParallaxReveal paragraph='Where I started, what I have built, and where I am going.' />
              </h2>
            </ParallaxFade>
          </div>

          <ParallaxFade>
            <p className='max-w-xl text-[13px] leading-[1.75] text-black/60 md:pb-1'>
              A continuous path from academic study to creative practice,
              research, and teaching.
            </p>
          </ParallaxFade>
        </header>

        <div className='mt-12 grid grid-cols-1 lg:mt-16 lg:grid-cols-[1fr_24px_1.25fr_24px_1fr] lg:items-stretch'>
          {/* LEARN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className='rounded-xl border border-black/[0.08] p-5 md:p-6'
          >
            <div className='flex items-baseline justify-between border-b border-black/10 pb-4'>
              <h3 className='text-[16px] font-medium'>Learn</h3>
              <span className='text-[9px] uppercase tracking-[0.18em] text-black/35'>
                Foundations
              </span>
            </div>

            <ol className='mt-5 space-y-5'>
              {education.map((item, index) => (
                <li
                  key={item.title}
                  className='grid grid-cols-[28px_1fr] gap-3'
                >
                  <span className='text-[10px] font-medium text-black/35'>
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className='text-[13px] font-medium leading-tight'>
                      {item.title}
                    </h4>
                    <p className='mt-1 text-[10.5px] leading-[1.55] text-black/50'>
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          <div className='hidden items-center justify-center lg:flex'>
            <ArrowRight size={18} strokeWidth={1.2} className='text-black/25' />
          </div>

          {/* APPLY */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className='mt-4 rounded-xl bg-neutral-100 p-5 md:p-6 lg:mt-0'
          >
            <div className='flex items-baseline justify-between border-b border-black/10 pb-4'>
              <h3 className='text-[16px] font-medium'>Apply</h3>
              <span className='text-[9px] uppercase tracking-[0.18em] text-black/35'>
                Practice
              </span>
            </div>

            <ol className='mt-5 divide-y divide-black/[0.08]'>
              {experience.map(item => {
                const Icon = item.icon;

                return (
                  <li
                    key={`${item.title}-${item.period}`}
                    className='grid grid-cols-[32px_1fr] gap-3 py-3 first:pt-0 last:pb-0'
                  >
                    <div className='flex size-8 items-center justify-center rounded-full border border-black/10 bg-white'>
                      <Icon size={13} strokeWidth={1.5} aria-hidden='true' />
                    </div>
                    <div className='min-w-0'>
                      <span className='block text-[8px] uppercase tracking-[0.14em] text-black/35'>
                        {item.period}
                      </span>
                      <h4 className='mt-1 text-[12.5px] font-medium leading-tight'>
                        {item.title}
                      </h4>
                    </div>
                  </li>
                );
              })}
            </ol>
          </motion.div>

          <div className='hidden items-center justify-center lg:flex'>
            <ArrowRight size={18} strokeWidth={1.2} className='text-black/25' />
          </div>

          {/* FORWARD */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className='mt-4 rounded-xl border border-black/[0.08] bg-neutral-50 p-5 md:p-6 lg:mt-0'
          >
            <div className='flex items-baseline justify-between border-b border-black/10 pb-4'>
              <h3 className='text-[16px] font-medium'>Move forward</h3>
              <span className='text-[9px] uppercase tracking-[0.18em] text-black/35'>
                Next
              </span>
            </div>

            <ul className='mt-5 space-y-3'>
              {forwardItems.map((item, index) => (
                <li
                  key={item}
                  className='grid grid-cols-[24px_1fr] gap-2 rounded-lg border border-black/[0.06] bg-white p-3 text-[12px] leading-[1.45]'
                >
                  <span className='text-[9px] text-black/35'>0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className='mt-5 flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-black/35 lg:hidden'>
          <span>Learn</span>
          <ArrowRight size={12} />
          <span>Apply</span>
          <ArrowRight size={12} />
          <span>Move forward</span>
        </div>
      </div>
    </section>
  );
}
