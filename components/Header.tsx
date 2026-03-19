'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/producto', label: 'Producto' },
    { href: '/tecnologia', label: 'Tecnologia' },
    { href: '/integraciones', label: 'Integraciones' },
    { href: '/empresa', label: 'Empresa' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-3 bg-black/40 backdrop-blur-2xl border-b border-white/[0.05]' 
          : 'py-5 bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 group">
          <span className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-glow-cyan transition-all duration-300">
            DILAURO
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-1 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className="relative px-5 py-2 text-sm font-medium text-white/60 hover:text-white transition-all duration-300 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-pink-500 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/comenzar">
            <Button 
              className="relative overflow-hidden bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-400 bg-[length:200%_100%] animate-gradient hover:shadow-[0_0_30px_rgba(0,240,181,0.5)] text-gray-900 font-semibold rounded-full px-6 py-2 transition-all duration-300"
            >
              <span className="relative z-10">Comenzar Ahora</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 glass-button rounded-lg"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden absolute top-full left-0 right-0 bg-black/80 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white/70 hover:text-white py-2 border-b border-white/5 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/comenzar" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full mt-4 bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-full">
              Comenzar Ahora
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
