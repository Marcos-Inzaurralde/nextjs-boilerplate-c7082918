'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';

interface PageLayoutProps {
  children: React.ReactNode;
  variant?: 'default' | 'cyan' | 'magenta' | 'mixed';
}

export default function PageLayout({ children, variant = 'default' }: PageLayoutProps) {
  return (
    <>
      <AnimatedBackground variant={variant} />
      <Header />
      <main className="relative z-10 w-full pt-24">
        {children}
      </main>
      <Footer />
    </>
  );
}
