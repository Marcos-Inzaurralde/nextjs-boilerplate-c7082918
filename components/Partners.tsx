'use client';

import { Monitor, Apple, Chrome, Smartphone, Tablet } from 'lucide-react';

export default function Partners() {
  const platforms = [
    { name: 'Windows', icon: Monitor, description: 'Windows 10/11' },
    { name: 'macOS', icon: Apple, description: 'Sonoma & newer' },
    { name: 'Web', icon: Chrome, description: 'All browsers' },
    { name: 'Android', icon: Smartphone, description: 'Android 12+' },
    { name: 'iOS', icon: Tablet, description: 'iOS 16+' },
  ];

  const companies = [
    'Netflix', 'Spotify', 'Adobe', 'Figma', 'Notion', 'Slack', 'Discord', 'GitHub'
  ];

  return (
    <section className="relative w-full py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-pink-400 text-xs uppercase tracking-widest">
            Ecosistema
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Compatibilidad Universal
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">
            Integrado nativamente con todos los sistemas operativos y las plataformas mas populares
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-20">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <div 
                key={platform.name}
                className="group flex flex-col items-center justify-center p-8 rounded-2xl glass-card hover:neon-cyan transition-all duration-500 cursor-pointer"
              >
                <Icon className="w-10 h-10 mb-4 text-white/40 group-hover:text-cyan-400 transition-colors duration-300" />
                <span className="text-base font-semibold text-white mb-1">
                  {platform.name}
                </span>
                <span className="text-xs text-white/30">
                  {platform.description}
                </span>
              </div>
            );
          })}
        </div>

        {/* Trusted by */}
        <div className="text-center">
          <p className="text-white/30 text-sm uppercase tracking-widest mb-8">
            Empresas que confian en nosotros
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {companies.map((company) => (
              <span 
                key={company}
                className="text-xl md:text-2xl font-bold text-white/20 hover:text-white/60 transition-colors duration-300 cursor-pointer"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
