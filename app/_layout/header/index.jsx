'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { ParallaxFade, ParallaxReveal } from '@/components';

const ease = [0.22, 1, 0.36, 0.6];

function FashionSketch() {
  const stroke = {
    fill: 'none',
    stroke: '#292929',
    strokeWidth: 1.15,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const draw = (delay, duration = 1.8) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      pathLength: {
        duration,
        delay,
        ease: 'easeInOut',
      },
      opacity: {
        duration: 0.3,
        delay,
      },
    },
  });

  const paths = [
    {
      d: 'M91 17 C81 13 69 19 67 32 C64 44 69 57 77 64 C84 70 94 70 102 62 C110 54 113 39 108 27 C105 18 98 14 91 17Z',
      delay: 0.1,
    },
    {
      d: 'M68 35 C65 22 74 10 88 9 C103 7 113 19 111 34 C110 45 106 53 103 59 C104 44 99 33 92 27 C84 34 76 37 68 35Z',
      delay: 0.35,
    },
    {
      d: 'M68 38 C61 51 62 66 70 78 C74 84 76 89 76 95 M106 39 C115 53 113 68 105 80 C101 86 100 91 101 96',
      delay: 0.55,
    },
    {
      d: 'M80 65 C80 76 78 82 73 88 M96 65 C96 76 99 82 104 87',
      delay: 0.75,
    },
    {
      d: 'M73 87 C63 88 53 94 47 103 C42 112 38 123 34 136 M104 87 C114 89 124 96 130 106 C135 116 140 126 144 136',
      delay: 0.95,
    },
    {
      d: 'M73 87 C78 92 84 96 89 96 C95 96 100 92 104 87',
      delay: 1.1,
    },
    {
      d: 'M47 103 C58 111 72 115 89 115 C107 115 120 111 130 106',
      delay: 1.25,
    },
    {
      d: 'M34 136 C43 132 54 129 64 128 M144 136 C133 131 122 128 112 127',
      delay: 1.4,
    },
    {
      d: 'M64 128 C65 145 63 157 59 171 M112 127 C111 144 115 158 120 171',
      delay: 1.55,
    },
    {
      d: 'M59 171 C52 188 42 207 29 224 C46 232 68 236 90 236 C112 236 134 231 151 223 C138 205 128 187 120 171',
      delay: 1.7,
      duration: 2.3,
    },
    {
      d: 'M59 171 C69 177 78 180 90 180 C102 180 112 176 120 171',
      delay: 1.95,
    },
    {
      d: 'M90 96 C85 120 82 148 81 177 M90 96 C98 123 105 149 112 177',
      delay: 2.1,
    },
    {
      d: 'M69 115 C66 138 59 158 50 183 M108 115 C117 139 126 161 138 184',
      delay: 2.25,
    },
    {
      d: 'M81 180 C72 198 64 216 59 231 M100 180 C109 200 119 218 126 230',
      delay: 2.4,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6 }}
      className='mx-auto mt-5 flex w-full justify-center'
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className='relative'
      >
        <svg
          viewBox='0 0 180 245'
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          className='h-[180px] w-[135px] overflow-visible sm:h-[205px] sm:w-[150px]'
          aria-hidden='true'
        >
          {/* MAIN FIGURE */}
          {paths.map((path, index) => (
            <motion.path
              key={index}
              d={path.d}
              {...stroke}
              {...draw(path.delay, path.duration)}
            />
          ))}

          {/* FACE DETAILS */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 2.7, duration: 1 }}
            stroke='#292929'
            strokeWidth='0.75'
            strokeLinecap='round'
            fill='none'
          >
            <path d='M78 43 Q81 45 84 43' />
            <path d='M96 43 Q99 45 102 43' />
            <path d='M89 46 L87 52' />
            <path d='M84 57 Q90 60 96 56' />
          </motion.g>

          {/* HAIR DETAILS */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ delay: 2.8, duration: 1.2 }}
            stroke='#555'
            strokeWidth='0.7'
            strokeLinecap='round'
            fill='none'
          >
            <path d='M71 28 C79 17 96 16 106 29' />
            <path d='M70 39 C73 25 82 19 89 17' />
            <path d='M105 37 C109 50 108 64 102 74' />
            <path d='M69 51 C67 65 70 75 76 83' />
          </motion.g>

          {/* GARMENT DETAILS */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 3, duration: 1.5 }}
            stroke='#777'
            strokeWidth='0.65'
            strokeLinecap='round'
            fill='none'
          >
            <path d='M73 91 Q89 105 105 91' />
            <path d='M77 99 Q89 109 101 99' />
            <path d='M89 116 C85 136 86 153 89 174' />
            <path d='M96 119 C102 139 108 157 115 171' />
            <path d='M68 130 C65 146 58 164 49 179' />
            <path d='M110 132 C118 151 127 168 136 181' />
            <path d='M82 184 C74 201 70 215 67 228' />
            <path d='M99 184 C108 203 115 218 119 228' />
            <path d='M39 222 Q89 241 141 222' />
          </motion.g>

          {/* LIGHT PENCIL HATCHING */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 3.3, duration: 1.5 }}
            stroke='#777'
            strokeWidth='0.55'
            strokeLinecap='round'
          >
            <path d='M47 191 L42 201' />
            <path d='M52 194 L47 205' />
            <path d='M57 197 L53 207' />
            <path d='M125 194 L130 204' />
            <path d='M130 191 L135 201' />
            <path d='M135 188 L140 198' />
          </motion.g>

          {/* ANIMATED FINAL SKETCH ACCENT */}
          <motion.path
            d='M22 229 Q89 247 157 227'
            stroke='#999'
            strokeWidth='0.65'
            strokeLinecap='round'
            fill='none'
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{
              delay: 3.5,
              duration: 1.8,
              ease: 'easeInOut',
            }}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}

export function Header() {
  return (
    <header className='overflow-hidden bg-white text-[#171717]'>
      {/* NAVIGATION */}
      <nav className='container relative z-30 flex items-center justify-between py-6'>
        <Link
          href='/'
          className='whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] transition-opacity duration-300 hover:opacity-60 sm:text-xs sm:tracking-[0.16em]'
        >
          <span className='sm:hidden'>DULASHI</span>
          <span className='hidden sm:inline'>DULASHI KONGAHAWATTA</span>
        </Link>

        <div className='flex shrink-0 items-center gap-3 sm:gap-10'>
          {/* ABOUT */}
          <Link
            href='/about'
            aria-label='About'
            className='group relative inline-flex min-h-11 items-center text-xs uppercase tracking-[0.14em] text-black/60 transition-colors duration-300 hover:text-black'
          >
            <span className='h-5 overflow-hidden'>
              <span className='flex flex-col transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5'>
                <span className='h-5'>About</span>
                <span className='h-5'>About</span>
              </span>
            </span>
          </Link>

          {/* CONTACT */}
          <Link
            href='/contact'
            aria-label='Contact'
            className='professional-button group flex size-11 min-h-11 items-center justify-center gap-2 border-0 bg-[#f3f3f1] p-2 hover:border-0 sm:w-auto sm:justify-start sm:px-3'
          >
            <span className='hidden whitespace-nowrap text-xs uppercase tracking-[0.14em] text-black transition-colors duration-300 group-hover:text-white sm:inline'>
              Contact
            </span>

            <span
              aria-hidden='true'
              className='flex size-7 items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:rotate-45'
            >
              <Mail size={14} strokeWidth={1.5} className='text-black' />
            </span>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className='section-spacing container relative py-8 pb-16 md:py-10 md:pb-24'>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-stretch md:gap-10 lg:gap-16'>
          {/* LEFT CONTENT */}
          <div className='flex flex-col justify-center'>
            <div className='flex flex-col justify-center'>
              {/* GREETING */}
              <ParallaxFade>
                <p className='section-eyebrow mb-3 font-medium uppercase text-black/55'>
                  <ParallaxReveal paragraph="Hello, I'm" />
                </p>
              </ParallaxFade>

              {/* NAME */}
              <div>
                <h1 className='text-[clamp(3rem,16vw,4.25rem)] font-semibold uppercase leading-[0.82] -tracking-wide md:text-[clamp(4.25rem,8.5vw,8.5rem)]'>
                  <ParallaxReveal paragraph='Dulashi' />
                </h1>

                <div className='mt-3 overflow-hidden'>
                  <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.35, ease }}
                    className='text-[clamp(1.15rem,2.5vw,2.25rem)] font-medium uppercase leading-none tracking-[0.04em] text-black/50'
                  >
                    Kongahawatta
                  </motion.p>
                </div>
              </div>

              {/* IDENTITY */}
              <ParallaxFade>
                <div className='mt-7 border-l border-black/20 pl-5'>
                  <p className='section-eyebrow font-semibold uppercase'>
                    Fashion Educator
                  </p>

                  <p className='section-eyebrow mt-2 font-normal uppercase text-black/55'>
                    Researcher & Designer
                  </p>
                </div>
              </ParallaxFade>

              {/* DESCRIPTION */}
              <ParallaxFade>
                <p className='section-copy mt-5 max-w-[430px] font-normal text-black/65'>
                  Exploring the relationship between creative practice,
                  knowledge, culture, materials, and contemporary fashion
                  through education, research, and design.
                </p>
              </ParallaxFade>
            </div>

            {/* LOCATION */}
            <div className='mt-6'>
              <p className='section-eyebrow font-medium uppercase text-black/45'>
                Based in
              </p>

              <p className='section-eyebrow mt-1.5 uppercase'>Sri Lanka</p>
            </div>

            {/* CENTERED FASHION SKETCH */}
            <FashionSketch />
          </div>

          {/* RIGHT IMAGE */}
          <div className='relative'>
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
              className='relative h-[300px] w-full overflow-hidden rounded-2xl bg-[#eeede9] shadow-sm sm:h-[380px] md:h-[540px] lg:h-[580px]'
            >
              <Image
                src='https://res.cloudinary.com/d2kn5xts/image/upload/v1787821876/pexels-ketut-subiyanto-4965010.jpg'
                alt='Fashion design and creative practice'
                fill
                priority
                sizes='(max-width: 768px) 100vw, 55vw'
                className='object-cover object-center transition-transform [transition-duration:1800ms] hover:scale-[1.035]'
              />
            </motion.div>
          </div>
        </div>
      </section>
    </header>
  );
}
