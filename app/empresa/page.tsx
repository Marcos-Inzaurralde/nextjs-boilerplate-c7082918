import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Users, Target, Rocket, Heart, ArrowRight, MapPin, Briefcase } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Empresa - DILAURO',
  description: 'Conoce al equipo detras de DILAURO y nuestra mision',
};

export default function EmpresaPage() {
  const values = [
    {
      icon: Target,
      title: 'Innovacion Radical',
      description: 'No seguimos tendencias, las creamos. Cada linea de codigo desafia el status quo.',
    },
    {
      icon: Users,
      title: 'Usuario Primero',
      description: 'Cada decision se toma pensando en como mejora la experiencia de nuestros usuarios.',
    },
    {
      icon: Rocket,
      title: 'Velocidad',
      description: 'Movemos rapido, iteramos constantemente y nunca dejamos de mejorar.',
    },
    {
      icon: Heart,
      title: 'Transparencia',
      description: 'Comunicacion abierta con nuestro equipo, usuarios e inversores.',
    },
  ];

  const stats = [
    { value: '2019', label: 'Fundado' },
    { value: '150+', label: 'Empleados' },
    { value: '50K+', label: 'Usuarios' },
    { value: '12', label: 'Paises' },
  ];

  const team = [
    { name: 'Maria Garcia', role: 'CEO & Co-founder', image: 'M' },
    { name: 'Carlos Rodriguez', role: 'CTO & Co-founder', image: 'C' },
    { name: 'Ana Martinez', role: 'VP Engineering', image: 'A' },
    { name: 'Luis Fernandez', role: 'VP Product', image: 'L' },
  ];

  const openPositions = [
    { title: 'Senior Frontend Engineer', location: 'Remote', type: 'Full-time' },
    { title: 'Backend Engineer (Go)', location: 'Madrid', type: 'Full-time' },
    { title: 'Product Designer', location: 'Remote', type: 'Full-time' },
    { title: 'DevOps Engineer', location: 'Remote', type: 'Full-time' },
  ];

  return (
    <PageLayout variant="magenta">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-pink-400 text-xs uppercase tracking-widest">
            Empresa
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Construyendo el
            <span className="block bg-gradient-to-r from-pink-400 to-cyan-500 bg-clip-text text-transparent">
              futuro del software
            </span>
          </h1>
          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
            Somos un equipo apasionado por crear herramientas que potencien a las personas y empresas de todo el mundo
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/40 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Nuestros valores
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Los principios que guian cada decision que tomamos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="glass-card rounded-2xl p-8 text-center hover:neon-magenta transition-all duration-500">
                  <div className="inline-flex p-4 rounded-2xl bg-pink-500/10 mb-4">
                    <Icon className="w-8 h-8 text-pink-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-white/40 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Liderazgo
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Un equipo con decadas de experiencia combinada en las mejores empresas de tecnologia
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 text-center hover:neon-cyan transition-all duration-500">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-pink-500/20 flex items-center justify-center text-3xl font-bold text-white">
                  {member.image}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className="text-white/40 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-12 neon-magenta">
            <div className="text-center mb-12">
              <Briefcase className="w-12 h-12 text-pink-400 mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Unete a nuestro equipo
              </h2>
              <p className="text-white/50 max-w-lg mx-auto">
                Estamos buscando personas excepcionales para construir el futuro con nosotros
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {openPositions.map((position, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <div>
                    <h3 className="font-semibold text-white">{position.title}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1 text-white/40 text-sm">
                        <MapPin className="w-3 h-3" />
                        {position.location}
                      </span>
                      <span className="text-white/40 text-sm">{position.type}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/40" />
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/empleos">
                <Button className="bg-gradient-to-r from-pink-400 to-pink-500 text-white font-semibold rounded-full px-8 py-6">
                  Ver todas las posiciones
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
