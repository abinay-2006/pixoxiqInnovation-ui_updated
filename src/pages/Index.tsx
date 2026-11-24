import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Announcements from '@/components/Announcements';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Certifications from '@/components/Certifications';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Announcements />
      <About />
      <Services />
      <Process />
      <Testimonials />
      <FAQ />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
