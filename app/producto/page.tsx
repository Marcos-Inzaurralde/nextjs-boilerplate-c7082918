import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Zap, Shield, Cpu, Globe, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Producto - DILAURO',
  description: 'Descubre todas las caracteristicas revolucionarias de DILAURO',
};

export default function ProductoPage() {
  const features = [
    {
      icon: Zap,
      title: 'Motor de Rendimiento',
      description: 'Arquitectura optimizada para procesamiento en tiempo real con latencia sub-milisegundo',
      benefits: ['Procesamiento paralelo', 'Cache inteligente', 'Auto-escalado'],
    },
    {
      icon: Shield,
      title: 'Seguridad Enterprise',
      description: 'Proteccion de nivel militar con encriptacion end-to-end y compliance total',
      benefits: ['SOC2 Type II', 'GDPR Compliant', 'Zero-trust'],
    },
    {
      icon: Cpu,
      title: 'IA Nativa',
      description: 'Modelos de machine learning integrados que aprenden de tu flujo de trabajo',
      benefits: ['Auto-completado', 'Predicciones', 'Automatizacion'],
    },
    {
      icon: Globe,
      title: 'Multi-plataforma',
      description: 'Experiencia consistente en todos tus dispositivos con sincronizacion instantanea',
      benefits: ['Web, Desktop, Mobile', 'Offline-first', 'Real-time sync'],
    },
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: 'Gratis',
      description: 'Perfecto para comenzar',
      features: ['5 proyectos', '1GB almacenamiento', 'API basica', 'Soporte comunidad'],
      cta: 'Comenzar Gratis',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/mes',
      description: 'Para equipos en crecimiento',
      features: ['Proyectos ilimitados', '100GB almacenamiento', 'API completa', 'Soporte prioritario', 'Analytics avanzados'],
      cta: 'Probar 14 dias gratis',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Para grandes organizaciones',
      features: ['Todo en Pro', 'SLA 99.99%', 'SSO/SAML', 'Soporte dedicado', 'On-premise option'],
      cta: 'Contactar Ventas',
      highlighted: false,
    },
  ];

  return (
    <PageLayout variant="cyan">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-cyan-400 text-xs uppercase tracking-widest">
            Producto
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Todo lo que necesitas,
            <span className="block bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              nada que no
            </span>
          </h1>
          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
            DILAURO combina potencia, simplicidad y elegancia en una plataforma unificada que transforma la manera en que trabajas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/comenzar">
              <Button className="bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-full px-8 py-6 hover:shadow-[0_0_30px_rgba(0,240,181,0.5)] transition-all duration-300">
                Comenzar Ahora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" className="glass-button text-white rounded-full px-8 py-6">
                Ver Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="group glass-card rounded-3xl p-10 hover:neon-cyan transition-all duration-500">
                  <div className="flex items-start gap-6">
                    <div className="p-4 rounded-2xl bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                      <Icon className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                      <p className="text-white/50 mb-6">{feature.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {feature.benefits.map((benefit, i) => (
                          <span key={i} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 text-white/60 text-sm">
                            <Check className="w-3 h-3 text-cyan-400" />
                            {benefit}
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

      {/* Pricing Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Precios simples y transparentes
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Sin sorpresas, sin costos ocultos. Elige el plan que mejor se adapte a ti.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index} 
                className={`relative glass-card rounded-3xl p-8 transition-all duration-500 ${
                  plan.highlighted ? 'neon-cyan border-cyan-400/30' : 'hover:neon-cyan'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 text-xs font-bold">
                    Mas Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/40 text-sm">{plan.description}</p>
                </div>
                <div className="mb-8">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-white/40">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-white/60 text-sm">
                      <Check className="w-4 h-4 text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full rounded-full py-6 ${
                    plan.highlighted 
                      ? 'bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900' 
                      : 'glass-button text-white'
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
