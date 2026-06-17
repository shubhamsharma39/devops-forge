import ParticleCanvas from '@/components/ParticleCanvas';
import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TechStack from '@/components/TechStack';
import WhyUs from '@/components/WhyUs';
import CaseStudies from '@/components/CaseStudies';
import Security from '@/components/Security';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Background layer */}
      <ParticleCanvas />
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main id="main-content" style={{ position: 'relative', zIndex: 2, overflowX: 'hidden', width: '100%' }}>
        <Hero />

        {/* Divider */}
        <div className="neon-line" />

        <Services />

        <div className="neon-line" />

        <TechStack />

        <div className="neon-line" />

        <WhyUs />

        <div className="neon-line" />

        <CaseStudies />

        <div className="neon-line" />

        <Security />

        <div className="neon-line" />

        <Process />

        <div className="neon-line" />

        <Testimonials />

        <div className="neon-line" />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
