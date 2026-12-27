import { InProgress } from '@/components';

import { Transition } from '../../_layout/transition';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Work | Dulashi Kongahawatta',
  description:
    'This is a placeholder description for my portfolio. Replace this with your own professional summary.',
};

export default function Work() {
  return (
    <Transition>
      <InProgress>Work Page</InProgress>
    </Transition>
  );
}
