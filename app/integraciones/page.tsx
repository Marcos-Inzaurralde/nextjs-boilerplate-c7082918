import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Search, ArrowRight, Plug, Code2, Webhook, Blocks } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Integraciones - DILAURO',
  description: 'Conecta DILAURO con todas tus herramientas favoritas',
};

export default function IntegracionesPage() {
  const categories = [
    { name: 'Todas', count: 500 },
    { name: 'Productividad', count: 120 },
    { name: 'Desarrollo', count: 85 },
    { name: 'Marketing', count: 75 },
    { name: 'Ventas', count: 60 },
    { name: 'Finanzas', count: 45 },
  ];

  const integrations = [
    { name: 'Slack', category: 'Productividad', description: 'Notificaciones y comandos en tiempo real', popular: true },
    { name: 'GitHub', category: 'Desarrollo', description: 'Sync automatico con repositorios', popular: true },
    { name: 'Notion', category: 'Productividad', description: 'Documentacion sincronizada', popular: true },
    { name: 'Figma', category: 'Diseno', description: 'Design tokens y assets', popular: true },
    { name: 'Stripe', category: 'Finanzas', description: 'Pagos y suscripciones', popular: false },
    { name: 'Salesforce', category: 'Ventas', description: 'CRM bidireccional', popular: false },
    { name: 'HubSpot', category: 'Marketing', description: 'Automatizacion de marketing', popular: false },
    { name: 'Jira', category: 'Desarrollo', description: 'Tracking de issues', popular: false },
    { name: 'Linear', category: 'Desarrollo', description: 'Project management', popular: true },
    { name: 'Zapier', category: 'Automatizacion', description: 'Conecta 5000+ apps', popular: true },
    { name: 'Airtable', category: 'Productividad', description: 'Bases de datos flexibles', popular: false },
    { name: 'Discord', category: 'Comunicacion', description: 'Bots y webhooks', popular: false },
  ];

  const apiFeatures = [
    {
      icon: Code2,
      title: 'REST & GraphQL',
      description: 'APIs modernas con documentacion interactiva y playground integrado',
    },
    {
      icon: Webhook,
      title: 'Webhooks',
      description: 'Eventos en tiempo real con retry automatico y logs detallados',
    },
    {
      icon: Blocks,
      title: 'SDKs Nativos',
      description: 'Librerias oficiales para JavaScript, Python, Ruby, Go y mas',
    },
    {
      icon: Plug,
      title: 'OAuth 2.0',
      description: 'Autenticacion segura con scopes granulares y tokens de larga duracion',
    },
  ];

  return (
    <PageLayout variant="mixed">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-cyan-400 text-xs uppercase tracking-widest">
            Integraciones
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Conecta con
            <span className="block bg-gradient-to-r from-cyan-400 via-white to-pink-500 bg-clip-text text-transparent">
              todo tu stack
            </span>
          </h1>
          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
            Mas de 500 integraciones nativas para que tu flujo de trabajo nunca se detenga
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input 
              type="text"
              placeholder="Buscar integraciones..."
              className="w-full pl-12 pr-4 py-4 rounded-full glass-card text-white placeholder:text-white/30 focus:outline-none focus:neon-cyan transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  index === 0 
                    ? 'bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900' 
                    : 'glass-button text-white/60 hover:text-white'
                }`}
              >
                {cat.name}
                <span className="ml-2 text-xs opacity-60">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Grid */}
      <section className="py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {integrations.map((integration, index) => (
              <div 
                key={index}
                className="group glass-card rounded-2xl p-6 hover:neon-cyan transition-all duration-500 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-xl font-bold text-white">
                    {integration.name.charAt(0)}
                  </div>
                  {integration.popular && (
                    <span className="px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs">
                      Popular
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{integration.name}</h3>
                <p className="text-white/40 text-sm mb-3">{integration.description}</p>
                <span className="text-xs text-white/30">{integration.category}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="glass-button text-white rounded-full px-8 py-6">
              Ver todas las integraciones
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card rounded-3xl p-12 neon-cyan">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Construye tus propias integraciones
              </h2>
              <p className="text-white/50 max-w-lg mx-auto">
                API potente y documentacion completa para crear exactamente lo que necesitas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {apiFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-4 rounded-2xl bg-white/5 mb-4">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-white/40 text-sm">{feature.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <Link href="/docs">
                <Button className="bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-full px-8 py-6">
                  Explorar Documentacion
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
