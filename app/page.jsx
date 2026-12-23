import {
  BeyondClassRoom,
  Contact,
  Description,
  DesignProjects,
  DesignProjectsTwo,
  Header,
  Journey,
  Navbar,
  Project,
  Research,
  Teaching,
  Transition,
} from '@/layout';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Home | Dulashi Kongahawatta',
  description:
    'This is a placeholder description for my portfolio. Replace this with your own professional summary.',
};

export default function Home() {
  return (
    <Transition>
      <Header />
      <main>
        <Description />
        <Journey />
        <Research />
        <Teaching />
        <BeyondClassRoom />
        <DesignProjects />
        <DesignProjectsTwo />
        <Project />
      </main>
      <Contact />
    </Transition>
  );
}
