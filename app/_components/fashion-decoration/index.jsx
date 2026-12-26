'use client';

export function FashionDecoration({ variant = 'thread', className = '' }) {
  if (variant === 'sketch') {
    return (
      <svg
        aria-hidden='true'
        viewBox='0 0 180 260'
        fill='none'
        className={className}
      >
        <g
          className='fashion-sketch-draw'
          stroke='currentColor'
          strokeWidth='0.7'
        >
          <path d='M90 18c-17 0-29 13-29 29 0 12 7 21 17 25v22L42 112l17 22 19-12v111h24V122l19 12 17-22-36-18V72c10-4 17-13 17-25 0-16-12-29-29-29Z' />
          <path d='M78 94c8 7 16 7 24 0M78 72c8 8 16 8 24 0M48 112l19 12M132 112l-19 12' />
          <path d='M78 233h24M78 22c4 5 8 7 12 7s8-2 12-7' />
        </g>
      </svg>
    );
  }

  if (variant === 'textile') {
    return (
      <svg
        aria-hidden='true'
        viewBox='0 0 260 120'
        fill='none'
        className={className}
      >
        <g className='textile-lines' stroke='currentColor' strokeWidth='0.75'>
          {[20, 46, 72, 98].map(y => (
            <path key={`horizontal-${y}`} d={`M8 ${y}H252`} />
          ))}
          {[22, 54, 86, 118, 150, 182, 214, 246].map(x => (
            <path key={`vertical-${x}`} d={`M${x} 8V112`} />
          ))}
        </g>
      </svg>
    );
  }

  if (variant === 'pattern') {
    return (
      <svg
        aria-hidden='true'
        viewBox='0 0 220 180'
        fill='none'
        className={className}
      >
        <g className='pattern-lines' stroke='currentColor' strokeWidth='0.85'>
          <path d='M30 150V42h160v108H30Z' />
          <path d='M30 42c35 18 125 18 160 0M30 150c35-18 125-18 160 0' />
          <path d='M110 42v108M30 96h160' strokeDasharray='3 5' />
          <circle cx='110' cy='96' r='28' />
        </g>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 260 100'
      fill='none'
      className={className}
    >
      <path
        className='fashion-thread'
        d='M8 73c36-58 66 41 103-12 27-39 54 33 92-14 16-20 29-16 49-7'
        stroke='currentColor'
        strokeWidth='0.8'
        strokeLinecap='round'
      />
      <g className='fashion-stitches' stroke='currentColor' strokeWidth='0.65'>
        <path d='M48 64l8-8M49 57l7 8M131 54l8-8M132 47l7 8M209 50l8-8M210 43l7 8' />
      </g>
    </svg>
  );
}
