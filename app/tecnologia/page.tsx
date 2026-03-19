import PageLayout from '@/components/PageLayout';
import { Cpu, Database, Cloud, Lock, Zap, Globe, Server, Code2 } from 'lucide-react';

export const metadata = {
  title: 'Tecnologia - DILAURO',
  description: 'La tecnologia de vanguardia que impulsa DILAURO',
};

export default function TecnologiaPage() {
  const techStack = [
    { icon: Cpu, name: 'Neural Engine', description: 'Procesadores de IA custom' },
    { icon: Database, name: 'GraphDB', description: 'Base de datos distribuida' },
    { icon: Cloud, name: 'Edge Network', description: 'CDN global de baja latencia' },
    { icon: Lock, name: 'Quantum Crypto', description: 'Encriptacion post-cuantica' },
  ];

  const architectureFeatures = [
    {
      icon: Server,
      title: 'Microservicios',
      description: 'Arquitectura modular que permite escalado independiente de cada componente',
      metrics: ['99.99% uptime', 'Auto-healing', 'Zero-downtime deploys'],
    },
    {
      icon: Zap,
      title: 'Event-Driven',
      description: 'Sistema basado en eventos para procesamiento asincrono y en tiempo real',
      metrics: ['1M+ eventos/seg', 'Sub-ms latency', 'At-least-once delivery'],
    },
    {
      icon: Globe,
      title: 'Multi-Region',
      description: 'Despliegue global con replicacion automatica y failover instantaneo',
      metrics: ['12 regiones', 'Auto-failover', 'Data residency'],
    },
    {
      icon: Code2,
      title: 'API-First',
      description: 'APIs RESTful y GraphQL con documentacion automatica y SDKs nativos',
      metrics: ['OpenAPI 3.1', '15+ SDKs', 'Webhooks'],
    },
  ];

  return (
    <PageLayout variant="magenta">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-pink-400 text-xs uppercase tracking-widest">
            Tecnologia
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Ingenieria de
            <span className="block bg-gradient-to-r from-pink-400 to-cyan-500 bg-clip-text text-transparent">
              otra dimension
            </span>
          </h1>
          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
            Construido sobre una base tecnologica que desafia los limites de lo que creias posible
          </p>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {techStack.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <div key={index} className="glass-card rounded-2xl p-8 text-center hover:neon-magenta transition-all duration-500">
                  <div className="inline-flex p-4 rounded-2xl bg-pink-500/10 mb-4">
                    <Icon className="w-8 h-8 text-pink-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{tech.name}</h3>
                  <p className="text-white/40 text-sm">{tech.description}</p>
                </div>
              );
            })}
          </div>

          {/* Architecture Diagram Placeholder */}
          <div className="glass-card rounded-3xl p-12 mb-20 text-center">
            <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-pink-500/10 via-transparent to-cyan-500/10 border border-white/10 flex items-center justify-center overflow-hidden">
              {/* Animated grid */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }}
              />
              {/* Floating nodes */}
              <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-cyan-400 animate-pulse-glow" />
              <div className="absolute top-1/3 right-1/3 w-4 h-4 rounded-full bg-pink-400 animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
              <div className="absolute bottom-1/4 left-1/3 w-4 h-4 rounded-full bg-cyan-400 animate-pulse-glow" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-1/3 right-1/4 w-4 h-4 rounded-full bg-pink-400 animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
              
              <div className="relative text-center">
                <span className="text-6xl font-bold text-white/10">DILAURO CORE</span>
              </div>
            </div>
            <p className="mt-8 text-white/40 max-w-2xl mx-auto">
              Arquitectura distribuida con mas de 200 microservicios operando en armonia para ofrecerte la mejor experiencia posible
            </p>
          </div>
        </div>
      </section>

      {/* Architecture Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Arquitectura de clase mundial
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Cada decision de ingenieria esta optimizada para rendimiento, seguridad y escalabilidad
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {architectureFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="glass-card rounded-3xl p-10 hover:neon-magenta transition-all duration-500">
                  <div className="flex items-start gap-6">
                    <div className="p-4 rounded-2xl bg-pink-500/10">
                      <Icon className="w-8 h-8 text-pink-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                      <p className="text-white/50 mb-6">{feature.description}</p>
                      <div className="flex flex-wrap gap-3">
                        {feature.metrics.map((metric, i) => (
                          <span key={i} className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 text-sm">
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
