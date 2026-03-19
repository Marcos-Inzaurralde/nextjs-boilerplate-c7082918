'use client';

import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipForward, Volume2, Maximize2, ArrowRight, Calendar, Clock, Users } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function DemoPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const totalTime = 180; // 3 minutes demo

  const chapters = [
    { time: 0, title: 'Introduccion', duration: '0:30' },
    { time: 30, title: 'Dashboard Overview', duration: '0:45' },
    { time: 75, title: 'Automatizaciones', duration: '0:50' },
    { time: 125, title: 'Integraciones', duration: '0:35' },
    { time: 160, title: 'Proximos pasos', duration: '0:20' },
  ];

  const testimonials = [
    {
      quote: 'DILAURO transformo completamente como trabaja nuestro equipo. La productividad aumento un 300%.',
      author: 'Maria Lopez',
      role: 'CTO, TechStartup',
    },
    {
      quote: 'La mejor decision que tomamos fue migrar a DILAURO. Simple, potente, increible.',
      author: 'Carlos Ruiz',
      role: 'Founder, DigitalAgency',
    },
  ];

  return (
    <PageLayout variant="cyan">
      {/* Hero Section */}
      <section className="min-h-[40vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-cyan-400 text-xs uppercase tracking-widest">
            Demo
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Ve DILAURO en
            <span className="block text-cyan-400">accion</span>
          </h1>
          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
            Un recorrido de 3 minutos por todas las capacidades que hacen de DILAURO la plataforma del futuro
          </p>
        </div>
      </section>

      {/* Video Player */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="glass-card rounded-3xl overflow-hidden neon-cyan">
            {/* Video Area - Placeholder */}
            <div className="aspect-video bg-gradient-to-br from-cyan-500/10 via-gray-900 to-pink-500/10 relative overflow-hidden">
              {/* Grid background */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,240,181,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,181,0.1) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }}
              />
              
              {/* Animated gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-transparent to-pink-500/5 animate-gradient" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                {/* Logo animation */}
                <div className="relative mb-8">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-cyan-400/20 to-pink-500/20 flex items-center justify-center border border-white/10 shadow-[0_0_80px_rgba(0,240,181,0.3)]">
                    <span className="text-5xl font-bold bg-gradient-to-br from-cyan-400 to-pink-500 bg-clip-text text-transparent">D</span>
                  </div>
                  {/* Orbiting dots */}
                  <div className="absolute inset-0 animate-spin" style={{ animationDuration: '10s' }}>
                    <div className="absolute -top-2 left-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(0,240,181,0.8)]" />
                  </div>
                  <div className="absolute inset-0 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
                    <div className="absolute -bottom-2 left-1/2 w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_15px_rgba(255,0,102,0.8)]" />
                  </div>
                </div>

                <div className="text-center max-w-md">
                  <h3 className="text-2xl font-bold text-white mb-3">Video Demo Proximamente</h3>
                  <p className="text-white/50 text-sm mb-6">
                    Estamos preparando una experiencia visual increible para mostrarte todo el potencial de DILAURO
                  </p>
                  
                  {/* Coming soon badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-xs text-white/60 uppercase tracking-wider">En produccion</span>
                  </div>
                </div>
              </div>

              {/* Floating particles */}
              <div className="absolute top-10 left-10 w-2 h-2 rounded-full bg-cyan-400/60 animate-pulse-glow" />
              <div className="absolute top-20 right-20 w-3 h-3 rounded-full bg-pink-400/60 animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
              <div className="absolute bottom-20 left-1/4 w-2 h-2 rounded-full bg-cyan-400/60 animate-pulse-glow" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-32 right-1/3 w-1.5 h-1.5 rounded-full bg-pink-400/60 animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
              <div className="absolute top-1/3 right-10 w-2 h-2 rounded-full bg-cyan-400/40 animate-pulse-glow" style={{ animationDelay: '2s' }} />
            </div>

            {/* Controls */}
            <div className="p-6 bg-black/40">
              {/* Progress bar */}
              <div className="mb-4">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 transition-all duration-300"
                    style={{ width: `${(currentTime / totalTime) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs text-white/40">
                  <span>{Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}</span>
                  <span>3:00</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <SkipForward className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Chapters */}
          <div className="mt-8 glass-card rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Capitulos</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {chapters.map((chapter, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTime(chapter.time)}
                  className={`p-3 rounded-xl text-left transition-all duration-300 ${
                    currentTime >= chapter.time && (chapters[index + 1] ? currentTime < chapters[index + 1].time : true)
                      ? 'bg-cyan-500/20 border border-cyan-400/30'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="text-xs text-white/40 block mb-1">{chapter.duration}</span>
                  <span className="text-sm font-medium text-white">{chapter.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-12 neon-cyan text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Listo para probarlo tu mismo?
            </h2>
            <p className="text-white/50 mb-8 max-w-lg mx-auto">
              Comienza tu prueba gratuita de 14 dias o agenda una demo personalizada con nuestro equipo
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/comenzar">
                <Button className="bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-full px-8 py-6 hover:shadow-[0_0_30px_rgba(0,240,181,0.5)] transition-all duration-300">
                  Comenzar Gratis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button variant="outline" className="glass-button text-white rounded-full px-8 py-6">
                <Calendar className="w-5 h-5 mr-2" />
                Agendar Demo
              </Button>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div className="flex items-center gap-2 text-white/40">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Setup en 2 minutos</span>
              </div>
              <div className="flex items-center gap-2 text-white/40">
                <Users className="w-4 h-4" />
                <span className="text-sm">50K+ usuarios activos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-card rounded-2xl p-8 hover:neon-cyan transition-all duration-500">
                <p className="text-lg text-white/70 mb-6 italic">
                  {`"${testimonial.quote}"`}
                </p>
                <div>
                  <p className="font-bold text-white">{testimonial.author}</p>
                  <p className="text-white/40 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
