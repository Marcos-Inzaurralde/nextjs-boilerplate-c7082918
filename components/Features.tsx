'use client';

import { Zap, Lock, Cpu, Gauge } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Velocidad Extrema',
      description: 'Rendimiento sin compromiso, procesamiento en tiempo real',
      color: 'from-cyan-400 to-cyan-500',
    },
    {
      icon: Lock,
      title: 'Seguridad Avanzada',
      description: 'Encriptación de nivel militar, protección total',
      color: 'from-cyan-400 to-cyan-500',
    },
    {
      icon: Cpu,
      title: 'IA Integrada',
      description: 'Aprendizaje automático para adaptarse a ti',
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: Gauge,
      title: 'Control Total',
      description: 'Personalization sin límites, tu software a tu medida',
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: Zap,
      title: 'Actualizaciones Automáticas',
      description: 'Siempre a la vanguardia sin interrupciones',
      color: 'from-cyan-400 to-cyan-500',
    },
    {
      icon: Lock,
      title: 'API Potente',
      description: 'Integración fluida con cualquier ecosistema',
      color: 'from-pink-500 to-pink-600',
    },
  ];

  return (
    <section className="relative w-full py-20 bg-gray-950">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Características Revolucionarias
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Descubre las capacidades que hacen a DILAURO el futuro del software
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-white/5"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
