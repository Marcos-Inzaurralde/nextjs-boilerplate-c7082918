import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Partners from '@/components/Partners';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';

export default function Page() {
  return (
    <>
      <AnimatedBackground variant="mixed" />
      <Header />
      <main className="relative z-10 w-full">
        <Hero />
        <Partners />
        <Features />
      </main>
      <Footer />
    </>
  );
}
