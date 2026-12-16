import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import WhyChooseUs from '../sections/WhyChooseUs';
import Courses from '../sections/Courses';
import Gallery from '../sections/Gallery';
import Journey from '../sections/Journey';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import FinalCTA from '../sections/FinalCTA';
import { usePageMeta } from '../lib/usePageMeta';

export default function Home() {
  usePageMeta(
    'The XL Academy — Data Science & Analytics Training',
    'Professional training institute for Data Science, Data Analytics, Business Analytics and MIS & Reporting. Online & Offline classes with placement assistance.',
  );

  return (
    <main>
      <Hero />
      <Stats />
      <WhyChooseUs />
      <Courses />
      <Gallery />
      <Journey />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
