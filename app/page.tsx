import Header from '@/components/Header';
import Hero from '@/components/Hero';
import LogoCarousel from '@/components/LogoCarousel';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import Solutions from '@/components/Solutions';
import Process from '@/components/Process';
import WhyUs from '@/components/WhyUs';
import HumanizedService from '@/components/HumanizedService';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import ContactForm from '@/components/ContactForm';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <LogoCarousel />
      <Stats />
      <Features />
      <Solutions />
      <Process />
      <WhyUs />
      <HumanizedService />
      <Testimonials />
      <FAQ />
      <ContactForm />
      <FinalCTA />
      <Footer />
    </main>
  );
}
