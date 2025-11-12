import Hero from '@/components/Hero';
import ProductCards from '@/components/ProductCards';
import About from '@/components/About';
import AppDownload from '@/components/AppDownload';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />
      <Hero />
      <ProductCards />
      <About />
      <AppDownload />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
