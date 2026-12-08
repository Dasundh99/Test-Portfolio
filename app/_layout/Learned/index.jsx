'use client';

import { motion } from 'framer-motion';
import {
  BookOpen,
  FlaskConical,
  GraduationCap,
  Palette,
  Users,
} from 'lucide-react';

import { ParallaxFade, ParallaxReveal } from '@/components';

const phrase = "What I've Learned Along the Way";

const journey = [
  {
    title: 'Fashion Design Intern',
    duration: '2021 – 2022',
    description:
      'Developed practical experience in fashion design through visual research, concept development, creative problem-solving, and collaborative studio practice.',
    icon: Palette,
    position: 'top',
  },
  {
    title: 'Assistant Lecturer',
    duration: '2022 – 2023',
    description:
      'Supported academic teaching and student development while strengthening skills in communication, mentoring, curriculum preparation, and classroom engagement.',
    icon: GraduationCap,
    position: 'bottom',
  },
  {
    title: "Master's Research Scholar",
    duration: '2023 – Present',
    description:
      'Engaged in structured academic research involving experimentation, critical analysis, independent inquiry, and the development of research-led design knowledge.',
    icon: FlaskConical,
    position: 'top',
  },
  {
    title: 'Research Student Member',
    duration: '2023 – Present',
    description:
      'Contributed to collaborative research initiatives while developing capabilities in academic communication, interdisciplinary collaboration, critical thinking, and problem-solving.',
    icon: Users,
    position: 'bottom',
  },
  {
    title: 'Visiting Lecturer',
    duration: '2024 – Present',
    description:
      'Deliver teaching and mentoring across fashion-related subjects, translating academic and professional knowledge into meaningful learning experiences for students.',
    icon: BookOpen,
    position: 'top',
  },
];

export function Learned() {
  return (
    <article className='relative overflow-hidden bg-white py-16 text-black md:py-24'>
      <div className='container relative z-10 mx-auto px-4 sm:px-6 lg:px-8'>
        {/* HEADER */}
        <header className='mb-16 md:mb-24'>
          <ParallaxFade>
            <span className='mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-black/40 sm:text-[11px]'>
              Professional & Academic Journey
            </span>
          </ParallaxFade>

          <ParallaxFade>
            <h2 className='max-w-4xl overflow-visible py-1 text-[clamp(2.5rem,5vw,4.2rem)] font-light uppercase leading-[0.92] tracking-tight text-black'>
              <ParallaxReveal paragraph={phrase} />
            </h2>
          </ParallaxFade>
        </header>

        {/* DESKTOP JOURNEY */}
        <div className='relative hidden lg:block'>
          <div className='relative mx-auto h-[460px] w-full'>
            {/* PATH CONTAINER */}
            <div className='absolute inset-x-0 top-1/2 z-0 h-[40px] -translate-y-1/2'>
              {/* Subtle path body backdrop */}
              <div className='absolute inset-0 rounded-full bg-black/[0.02]' />

              {/* Path outline border */}
              <div className='absolute inset-0 rounded-full border border-black/[0.08]' />

              {/* Center route dashed line */}
              <div className='absolute inset-x-0 top-1/2 border-t border-dashed border-black/[0.2]' />

              {/* TRAVELLING FIGURE */}
              <motion.div
                className='absolute left-0 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2'
                animate={{
                  left: ['0%', '25%', '50%', '75%', '100%'],
                }}
                transition={{
                  duration: 12,
                  ease: 'linear',
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -2, 0, -1, 0],
                  }}
                  transition={{
                    duration: 0.65,
                    ease: 'easeInOut',
                    repeat: Infinity,
                  }}
                  className='group relative flex cursor-pointer flex-col items-center'
                >
                  {/* Hair */}
                  <div className='absolute -top-1.5 size-3 rounded-full bg-black/80 transition-transform duration-300 group-hover:scale-110' />

                  {/* Head */}
                  <div className='relative z-10 size-2 rounded-full bg-black' />

                  {/* Body */}
                  <div
                    className='mt-0.5 h-4 w-3 bg-black/90'
                    style={{
                      clipPath: 'polygon(35% 0, 65% 0, 100% 100%, 0 100%)',
                    }}
                  />

                  {/* Legs */}
                  <div className='relative -mt-0.5 h-2.5 w-3'>
                    <motion.span
                      animate={{
                        rotate: [-25, 25, -25],
                      }}
                      transition={{
                        duration: 0.65,
                        repeat: Infinity,
                      }}
                      className='absolute left-1/2 top-0 h-2.5 w-px origin-top bg-black/90'
                    />
                    <motion.span
                      animate={{
                        rotate: [25, -25, 25],
                      }}
                      transition={{
                        duration: 0.65,
                        repeat: Infinity,
                      }}
                      className='absolute left-1/2 top-0 h-2.5 w-px origin-top bg-black/90'
                    />
                  </div>

                  {/* Shadow */}
                  <motion.div
                    animate={{
                      scaleX: [1, 0.65, 1],
                      opacity: [0.15, 0.05, 0.15],
                    }}
                    transition={{
                      duration: 0.65,
                      ease: 'easeInOut',
                      repeat: Infinity,
                    }}
                    className='absolute -bottom-1 h-px w-5 bg-black'
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* MILESTONES GRID */}
            <div className='absolute inset-0 grid grid-cols-5'>
              {journey.map((item, index) => {
                const Icon = item.icon;
                const isTop = item.position === 'top';

                return (
                  <motion.div
                    key={item.title}
                    initial={{
                      opacity: 0,
                      y: isTop ? -16 : 16,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.3,
                    }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className='group relative h-full'
                  >
                    {/* CONTENT CARD */}
                    <div
                      className={[
                        'absolute left-1/2 z-20',
                        'w-[clamp(170px,14vw,220px)]',
                        '-translate-x-1/2 text-center p-3 rounded-xl transition-all duration-300 hover:bg-black/[0.015]',
                        isTop
                          ? 'bottom-[calc(50%+76px)]'
                          : 'top-[calc(50%+76px)]',
                      ].join(' ')}
                    >
                      <ParallaxFade>
                        <span className='mb-1 inline-block text-[9px] font-medium uppercase tracking-[0.2em] text-black/40'>
                          {item.duration}
                        </span>
                      </ParallaxFade>

                      <ParallaxFade>
                        <h3 className='overflow-visible py-[0.05em] text-[13px] font-medium leading-[1.2] tracking-[-0.015em] text-black xl:text-sm'>
                          <ParallaxReveal paragraph={item.title} />
                        </h3>
                      </ParallaxFade>

                      <ParallaxFade>
                        <p className='mt-2 text-[10.5px] leading-[1.65] text-black/55'>
                          {item.description}
                        </p>
                      </ParallaxFade>
                    </div>

                    {/* CONNECTOR LINE */}
                    <div
                      className={[
                        'absolute left-1/2 z-10 w-px',
                        '-translate-x-1/2 bg-black/20 transition-colors duration-300 group-hover:bg-black/40',
                        isTop
                          ? 'bottom-[calc(50%+20px)] h-[56px]'
                          : 'top-[calc(50%+20px)] h-[56px]',
                      ].join(' ')}
                    />

                    {/* INTERACTIVE MILESTONE NODE */}
                    <div className='absolute left-1/2 top-1/2 z-30 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-black group-hover:shadow-md'>
                      <Icon
                        size={16}
                        strokeWidth={1.5}
                        className='text-black/60 transition-colors duration-300 group-hover:text-black'
                        aria-hidden='true'
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET JOURNEY */}
        <div
          className='relative lg:hidden'
          style={{
            '--timeline-x': '28px',
          }}
        >
          {/* VERTICAL PATH */}
          <div
            className='pointer-events-none absolute inset-y-0 z-0 w-[24px]'
            style={{
              left: 'calc(var(--timeline-x) - 12px)',
            }}
          >
            <div className='absolute inset-0 rounded-full bg-black/[0.02]' />
            <div className='absolute inset-0 rounded-full border border-black/[0.08]' />
            <div className='absolute left-1/2 top-0 h-full -translate-x-1/2 border-l border-dashed border-black/[0.2]' />
          </div>

          {/* MOBILE ITEMS LIST */}
          <div className='relative z-10 space-y-6 sm:space-y-8'>
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: 16,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className='group relative min-h-[110px]'
                >
                  {/* MILESTONE NODE */}
                  <div
                    className='absolute top-4 z-30 flex size-9 -translate-x-1/2 items-center justify-center rounded-full border border-black/15 bg-white shadow-sm transition-all duration-300 group-hover:border-black'
                    style={{
                      left: 'var(--timeline-x)',
                    }}
                  >
                    <Icon
                      size={14}
                      strokeWidth={1.5}
                      className='text-black/60'
                      aria-hidden='true'
                    />
                  </div>

                  {/* CONNECTOR */}
                  <div
                    className='absolute top-[35px] z-20 h-px bg-black/20'
                    style={{
                      left: 'var(--timeline-x)',
                      width: '24px',
                    }}
                  />

                  {/* CONTENT */}
                  <div className='relative z-10 ml-[56px] border-b border-black/10 pb-6 transition-all duration-300 group-hover:translate-x-1'>
                    <ParallaxFade>
                      <span className='mb-1 inline-block text-[9px] font-medium uppercase tracking-[0.2em] text-black/40'>
                        {item.duration}
                      </span>
                    </ParallaxFade>

                    <ParallaxFade>
                      <h3 className='text-[15px] font-medium leading-[1.2] tracking-[-0.015em] text-black'>
                        <ParallaxReveal paragraph={item.title} />
                      </h3>
                    </ParallaxFade>

                    <ParallaxFade>
                      <p className='mt-2 max-w-xl text-[11px] leading-[1.65] text-black/55'>
                        {item.description}
                      </p>
                    </ParallaxFade>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
