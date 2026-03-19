'use client';

import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Zap, Lock, Cpu, Globe, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ExplorarPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Zap,
      title: 'Dashboard Inteligente',
      description: 'Un centro de control que se adapta a tu forma de trabajar. Widgets personalizables, metricas en tiempo real y acceso rapido a todo.',
      preview: 'dashboard',
    },
    {
      icon: Cpu,
      title: 'Motor de IA',
      description: 'Automatizacion inteligente que aprende de tus patrones. Sugerencias proactivas, auto-completado y predicciones.',
      preview: 'ai',
    },
    {
      icon: Lock,
      title: 'Vault Seguro',
      description: 'Almacenamiento cifrado de extremo a extremo. Tus datos protegidos con tecnologia de nivel militar.',
      preview: 'vault',
    },
    {
      icon: Globe,
      title: 'Colaboracion Global',
      description: 'Trabaja con tu equipo en tiempo real, sin importar donde esten. Edicion simultanea y comentarios instantaneos.',
      preview: 'collab',
    },
    {
      icon: Layers,
      title: 'Integraciones',
      description: 'Conecta con mas de 500 herramientas. APIs potentes y webhooks personalizables.',
      preview: 'integrations',
    },
    {
      icon: Sparkles,
      title: 'Automatizaciones',
      description: 'Crea flujos de trabajo complejos sin codigo. Triggers, acciones y condiciones visuales.',
      preview: 'automation',
    },
  ];

  return (
    <PageLayout variant="mixed">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-cyan-400 text-xs uppercase tracking-widest">
            Explorar
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Descubre el poder de
            <span className="block bg-gradient-to-r from-cyan-400 via-white to-pink-500 bg-clip-text text-transparent">
              DILAURO
            </span>
          </h1>
          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
            Un tour interactivo por todas las capacidades que hacen de DILAURO una experiencia unica
          </p>
        </div>
      </section>

      {/* Interactive Feature Explorer */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Feature List */}
            <div className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeFeature === index;
                
                return (
                  <div
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`cursor-pointer p-6 rounded-2xl transition-all duration-500 ${
                      isActive 
                        ? 'glass-card neon-cyan' 
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl transition-colors duration-300 ${
                        isActive ? 'bg-cyan-500/20' : 'bg-white/5'
                      }`}>
                        <Icon className={`w-6 h-6 transition-colors duration-300 ${
                          isActive ? 'text-cyan-400' : 'text-white/40'
                        }`} />
                      </div>
                      <div>
                        <h3 className={`text-lg font-bold mb-2 transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-white/70'
                        }`}>
                          {feature.title}
                        </h3>
                        <p className={`text-sm transition-colors duration-300 ${
                          isActive ? 'text-white/60' : 'text-white/30'
                        }`}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Preview Area */}
            <div className="glass-card rounded-3xl p-8 neon-cyan sticky top-32 h-fit">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-cyan-500/10 via-transparent to-pink-500/10 border border-white/10 flex items-center justify-center overflow-hidden relative">
                {/* Animated preview placeholder */}
                <div className="absolute inset-0">
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />
                </div>
                
                {/* Feature-specific visualization */}
                <div className="relative text-center z-10">
                  {(() => {
                    const Icon = features[activeFeature].icon;
                    return (
                      <>
                        <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-pink-500/20 flex items-center justify-center animate-float">
                          <Icon className="w-12 h-12 text-cyan-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {features[activeFeature].title}
                        </h3>
                        <p className="text-white/40 text-sm max-w-xs mx-auto">
                          Vista previa interactiva
                        </p>
                      </>
                    );
                  })()}
                </div>

                {/* Floating elements */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-cyan-400 animate-pulse-glow" />
                <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-pink-400 animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
                <div className="absolute bottom-1/4 right-1/4 w-3 h-3 rounded-full bg-cyan-400 animate-pulse-glow" style={{ animationDelay: '1s' }} />
              </div>

              <div className="mt-6 flex gap-4">
                <Link href="/demo" className="flex-1">
                  <Button className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-full py-6">
                    <Play className="w-5 h-5 mr-2" />
                    Ver Demo Completa
                  </Button>
                </Link>
                <Link href="/comenzar" className="flex-1">
                  <Button variant="outline" className="w-full glass-button text-white rounded-full py-6">
                    Probar Gratis
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Para cada tipo de equipo
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              DILAURO se adapta a tu flujo de trabajo, no al reves
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Startups', description: 'Mueve rapido sin sacrificar calidad. Escala cuando lo necesites.' },
              { title: 'Enterprise', description: 'Seguridad, compliance y control que las grandes empresas requieren.' },
              { title: 'Agencias', description: 'Gestiona multiples clientes y proyectos desde un solo lugar.' },
            ].map((useCase, index) => (
              <div key={index} className="glass-card rounded-3xl p-10 text-center hover:neon-cyan transition-all duration-500">
                <h3 className="text-2xl font-bold text-white mb-4">{useCase.title}</h3>
                <p className="text-white/40 mb-6">{useCase.description}</p>
                <Link href="/comenzar">
                  <Button variant="outline" className="glass-button text-white rounded-full px-6">
                    Empezar
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
