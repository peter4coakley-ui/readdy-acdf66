import Navbar from '@/components/feature/Navbar';
import Hero from '@/components/feature/Hero';
import Services from '@/components/feature/Services';
import WhyChooseUs from '@/components/feature/WhyChooseUs';
import Gallery from '@/components/feature/Gallery';
import Process from '@/components/feature/Process';
import StatsBanner from '@/components/feature/StatsBanner';
import About from '@/components/feature/About';
import ServiceAreas from '@/components/feature/ServiceAreas';
import Testimonials from '@/components/feature/Testimonials';
import CTABanner from '@/components/feature/CTABanner';
import FAQ from '@/components/feature/FAQ';
import Contact from '@/components/feature/Contact';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import SeoSchema from '@/components/feature/SeoSchema';

export default function Home() {
  return (
    <div className="min-h-screen">
      <SeoSchema />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Process />
        <StatsBanner />
        <About />
        <ServiceAreas />
        <Testimonials />
        <CTABanner />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}