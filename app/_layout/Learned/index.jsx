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
    <article className='md:py-18 relative overflow-hidden bg-white py-14 text-black'>
      <div className='container relative z-10'>
        {/* HEADER */}
        <header className='mb-12 md:mb-16'>
          <ParallaxFade>
            <span className='mb-5 block text-[9px] uppercase tracking-[0.22em] text-black/40 sm:text-[10px]'>
              Professional & Academic Journey
            </span>
          </ParallaxFade>

          <ParallaxFade>
            <h2 className='max-w-4xl overflow-visible py-1 text-[clamp(2.8rem,5vw,4.5rem)] uppercase leading-[0.9] -tracking-wider text-black'>
              <ParallaxReveal paragraph={phrase} />
            </h2>
          </ParallaxFade>
        </header>

        {/* DESKTOP JOURNEY */}
        <div className='relative hidden lg:block'>
          <div className='relative mx-auto h-[420px] w-full'>
            {/* PATH */}
            <div className='absolute inset-x-0 top-1/2 z-0 h-[34px] -translate-y-1/2'>
              {/* subtle path body */}
              <div className='absolute inset-0 rounded-full bg-black/[0.018]' />

              {/* path outline */}
              <div className='absolute inset-0 rounded-full border border-black/[0.08]' />

              {/* centre route */}
              <div className='absolute inset-x-0 top-1/2 border-t border-dashed border-black/[0.18]' />

              {/* TRAVELLING FIGURE */}
              <motion.div
                className='absolute left-0 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2'
                animate={{
                  left: ['0%', '25%', '50%', '75%', '100%'],
                }}
                transition={{
                  duration: 11,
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
                  className='relative flex flex-col items-center'
                >
                  {/* Hair */}
                  <div className='absolute -top-1.5 size-3 rounded-full bg-black/80' />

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

            {/* MILESTONES */}
            <div className='absolute inset-0 grid grid-cols-5'>
              {journey.map((item, index) => {
                const Icon = item.icon;
                const isTop = item.position === 'top';

                return (
                  <motion.div
                    key={item.title}
                    initial={{
                      opacity: 0,
                      y: isTop ? -14 : 14,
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
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className='relative h-full'
                  >
                    {/* CONTENT */}
                    <div
                      className={[
                        'absolute left-1/2 z-20',
                        'w-[clamp(160px,13vw,210px)]',
                        '-translate-x-1/2 text-center',
                        isTop
                          ? 'bottom-[calc(50%+72px)]'
                          : 'top-[calc(50%+72px)]',
                      ].join(' ')}
                    >
                      <ParallaxFade>
                        <span className='text-[8px] uppercase tracking-[0.2em] text-black/35'>
                          {item.duration}
                        </span>
                      </ParallaxFade>

                      <ParallaxFade>
                        <h3 className='mt-2 overflow-visible py-[0.05em] text-[13px] leading-[1.15] tracking-[-0.015em] text-black xl:text-sm'>
                          <ParallaxReveal paragraph={item.title} />
                        </h3>
                      </ParallaxFade>

                      <ParallaxFade>
                        <p className='mt-2 text-[10px] leading-[1.65] text-black/50'>
                          {item.description}
                        </p>
                      </ParallaxFade>
                    </div>

                    {/* CONNECTOR */}
                    <div
                      className={[
                        'absolute left-1/2 z-10 w-px',
                        '-translate-x-1/2 bg-black/15',
                        isTop
                          ? 'bottom-[calc(50%+20px)] h-[52px]'
                          : 'top-[calc(50%+20px)] h-[52px]',
                      ].join(' ')}
                    />

                    {/* MILESTONE */}
                    <div className='absolute left-1/2 top-1/2 z-30 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-white transition-all duration-500 hover:scale-105 hover:border-black/35'>
                      <Icon
                        size={15}
                        strokeWidth={1.35}
                        className='text-black/55 transition-colors duration-300 group-hover:text-black'
                        aria-hidden='true'
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE JOURNEY */}
        <div
          className='relative lg:hidden'
          style={{
            '--timeline-x': '24px',
          }}
        >
          {/* VERTICAL PATH */}
          <div
            className='pointer-events-none absolute inset-y-0 z-0 w-[24px]'
            style={{
              left: 'calc(var(--timeline-x) - 12px)',
            }}
          >
            <div className='absolute inset-0 rounded-full bg-black/[0.018]' />

            <div className='absolute inset-0 rounded-full border border-black/[0.07]' />

            <div className='absolute left-1/2 top-0 h-full -translate-x-1/2 border-l border-dashed border-black/[0.18]' />
          </div>

          {/* MOBILE ITEMS */}
          <div className='relative z-10 space-y-5 sm:space-y-6'>
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: 12,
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
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className='relative min-h-[105px]'
                >
                  {/* MILESTONE */}
                  <div
                    className='absolute top-4 z-30 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-black/15 bg-white'
                    style={{
                      left: 'var(--timeline-x)',
                    }}
                  >
                    <Icon
                      size={12}
                      strokeWidth={1.35}
                      className='text-black/55'
                      aria-hidden='true'
                    />
                  </div>

                  {/* CONNECTOR */}
                  <div
                    className='bg-black/12 absolute top-[31px] z-20 h-px'
                    style={{
                      left: 'var(--timeline-x)',
                      width: '20px',
                    }}
                  />

                  {/* CONTENT */}
                  <div className='relative z-10 ml-[48px] border-b border-black/10 pb-5'>
                    <ParallaxFade>
                      <span className='text-[8px] uppercase tracking-[0.2em] text-black/35'>
                        {item.duration}
                      </span>
                    </ParallaxFade>

                    <ParallaxFade>
                      <h3 className='mt-1.5 text-[14px] leading-[1.1] tracking-[-0.015em] text-black'>
                        <ParallaxReveal paragraph={item.title} />
                      </h3>
                    </ParallaxFade>

                    <ParallaxFade>
                      <p className='mt-2 max-w-xl text-[10.5px] leading-[1.65] text-black/50'>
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
