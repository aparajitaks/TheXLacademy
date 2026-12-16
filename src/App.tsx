import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { ModalProvider } from './components/ModalContext';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import WhyChooseUs from './sections/WhyChooseUs';
import Courses from './sections/Courses';
import Gallery from './sections/Gallery';
import Journey from './sections/Journey';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';

export default function App() {
  return (
    <ModalProvider>
      <div id="site-header">
        <Header />
      </div>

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

      <div id="site-footer">
        <Footer />
      </div>

      <FloatingActions />
    </ModalProvider>
  );
}
