'use client';

import { Zap, Lock, Cpu, Gauge, RefreshCw, Code2 } from 'lucide-react';
import { useState } from 'react';

export default function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const features = [
    {
      icon: Zap,
      title: 'Velocidad Extrema',
      description: 'Rendimiento sin compromiso. Procesamiento en tiempo real con latencia inferior a 1ms. Optimizado para escalar infinitamente.',
      color: 'cyan',
      stats: '0.1ms latency',
    },
    {
      icon: Lock,
      title: 'Seguridad Cuantica',
      description: 'Encriptacion de nivel militar con algoritmos post-cuanticos. Certificacion SOC2 y ISO 27001. Zero-trust architecture.',
      color: 'cyan',
      stats: 'AES-256',
    },
    {
      icon: Cpu,
      title: 'IA Integrada',
      description: 'Modelos de aprendizaje profundo que se adaptan a tu workflow. Prediccion inteligente y automatizacion contextual.',
      color: 'magenta',
      stats: 'GPT-5 Ready',
    },
    {
      icon: Gauge,
      title: 'Control Total',
      description: 'Dashboard unificado con metricas en tiempo real. Personalizacion ilimitada con nuestro SDK. API-first design.',
      color: 'magenta',
      stats: '99.99% SLA',
    },
    {
      icon: RefreshCw,
      title: 'Sync Universal',
      description: 'Sincronizacion en tiempo real entre todos tus dispositivos. Conflict resolution automatico. Offline-first.',
      color: 'cyan',
      stats: 'Real-time',
    },
    {
      icon: Code2,
      title: 'API Potente',
      description: 'RESTful y GraphQL endpoints. SDKs para 15+ lenguajes. Webhooks configurables y rate limiting inteligente.',
      color: 'magenta',
      stats: '15+ SDKs',
    },
  ];

  return (
    <section className="relative w-full py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-cyan-400 text-xs uppercase tracking-widest">
            Capacidades
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Caracteristicas
            <span className="block bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              Revolucionarias
            </span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Descubre las capacidades que hacen a DILAURO el futuro del software empresarial
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <div 
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative p-8 rounded-3xl glass-card transition-all duration-500 cursor-pointer ${
                  isHovered 
                    ? feature.color === 'cyan' 
                      ? 'neon-cyan border-cyan-400/30' 
                      : 'neon-magenta border-pink-400/30'
                    : 'hover:bg-white/[0.06]'
                }`}
              >
                {/* Background glow on hover */}
                <div 
                  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    feature.color === 'cyan' 
                      ? 'bg-gradient-to-br from-cyan-500/10 to-transparent' 
                      : 'bg-gradient-to-br from-pink-500/10 to-transparent'
                  }`} 
                />

                {/* Icon */}
                <div 
                  className={`relative inline-flex p-4 rounded-2xl mb-6 transition-all duration-500 ${
                    feature.color === 'cyan'
                      ? 'bg-cyan-500/10 group-hover:bg-cyan-500/20'
                      : 'bg-pink-500/10 group-hover:bg-pink-500/20'
                  }`}
                >
                  <Icon 
                    className={`w-7 h-7 transition-all duration-300 ${
                      feature.color === 'cyan' ? 'text-cyan-400' : 'text-pink-400'
                    } ${isHovered ? 'scale-110' : ''}`} 
                  />
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-glow-cyan transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="relative text-white/40 text-sm leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Stats badge */}
                <div 
                  className={`relative inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                    feature.color === 'cyan' 
                      ? 'bg-cyan-500/10 text-cyan-400' 
                      : 'bg-pink-500/10 text-pink-400'
                  }`}
                >
                  {feature.stats}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
