import SmoothScroll from '@/components/SmoothScroll';
import ScrollProgress from '@/components/ScrollProgress';
import Header from '@/components/Header';
import Hero from '@/sections/Hero';
import Work from '@/sections/Work';
import About from '@/sections/About';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
