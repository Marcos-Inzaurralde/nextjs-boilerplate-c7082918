'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Floating orbs that follow mouse */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-cyan-500/20 to-cyan-400/10 blur-[120px] transition-transform duration-1000 ease-out"
        style={{ transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)` }}
      />
      <div 
        className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-pink-500/20 to-pink-400/10 blur-[100px] transition-transform duration-1000 ease-out"
        style={{ transform: `translate(${-mousePosition.x * 3}px, ${-mousePosition.y * 3}px)` }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass-card neon-cyan">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-xs md:text-sm font-medium text-cyan-400 uppercase tracking-wider">
            El Futuro Ya No Espera
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tight">
          <span className="block">El Software</span>
          <span className="block bg-gradient-to-r from-cyan-400 via-white to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_100%]">
            Que Redefine
          </span>
          <span className="block">Todo</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          DILAURO no es una evolucion. Es una nueva dimension. Tan avanzado que los sistemas operativos se integraron a nosotros.
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-12 max-w-xl mx-auto">
          {[
            { value: '99.9%', label: 'Uptime' },
            { value: '10x', label: 'Mas Rapido' },
            { value: '500+', label: 'Integraciones' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-4 rounded-xl">
              <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/explorar">
            <Button 
              size="lg"
              className="group relative overflow-hidden bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-400 bg-[length:200%_100%] animate-gradient text-gray-900 font-bold text-base px-8 py-6 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,240,181,0.6)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explorar DILAURO
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </Link>
          <Link href="/demo">
            <Button 
              size="lg"
              variant="outline"
              className="group glass-button text-white font-semibold text-base px-8 py-6 rounded-full hover:neon-cyan"
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Ver Demo
            </Button>
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
