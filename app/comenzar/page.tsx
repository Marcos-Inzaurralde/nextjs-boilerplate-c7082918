'use client';

import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Github, Mail, Chrome } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ComenzarPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
  });

  const benefits = [
    'Acceso inmediato a todas las funciones',
    'Sin tarjeta de credito requerida',
    '14 dias de prueba gratuita',
    'Soporte prioritario incluido',
  ];

  const socialLogins = [
    { icon: Github, name: 'GitHub', color: 'hover:bg-white/10' },
    { icon: Chrome, name: 'Google', color: 'hover:bg-white/10' },
    { icon: Mail, name: 'Email', color: 'hover:bg-white/10' },
  ];

  return (
    <PageLayout variant="cyan">
      <section className="min-h-[80vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-5xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Info */}
            <div>
              <span className="inline-block px-4 py-2 mb-6 rounded-full glass-card text-cyan-400 text-xs uppercase tracking-widest">
                Comenzar
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Comienza tu viaje con
                <span className="block text-cyan-400">DILAURO</span>
              </h1>
              <p className="text-lg text-white/50 mb-8">
                Unete a miles de equipos que ya estan transformando su productividad con nuestra plataforma
              </p>

              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span className="text-white/70">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right side - Form */}
            <div className="glass-card rounded-3xl p-8 neon-cyan">
              {/* Progress indicator */}
              <div className="flex items-center gap-2 mb-8">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex-1 flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      step >= s ? 'bg-cyan-400 text-gray-900' : 'bg-white/10 text-white/40'
                    }`}>
                      {step > s ? <Check className="w-4 h-4" /> : s}
                    </div>
                    {s < 3 && (
                      <div className={`flex-1 h-0.5 transition-colors duration-300 ${
                        step > s ? 'bg-cyan-400' : 'bg-white/10'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-4">Elige como registrarte</h2>
                  
                  <div className="space-y-3">
                    {socialLogins.map((login, index) => {
                      const Icon = login.icon;
                      return (
                        <button
                          key={index}
                          onClick={() => setStep(2)}
                          className={`w-full flex items-center justify-center gap-3 p-4 rounded-xl glass-button text-white font-medium transition-all duration-300 ${login.color}`}
                        >
                          <Icon className="w-5 h-5" />
                          Continuar con {login.name}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="px-4 text-sm text-white/40 bg-[#0a0a0f]">o continua con email</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-4 rounded-xl glass-card text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    />
                    <Button 
                      onClick={() => setStep(2)}
                      className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-xl py-6"
                    >
                      Continuar
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-4">Cuentanos sobre ti</h2>
                  
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-4 rounded-xl glass-card text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    />
                    <input
                      type="text"
                      placeholder="Nombre de tu empresa"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-4 rounded-xl glass-card text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    />
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-4 rounded-xl glass-card text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 appearance-none bg-transparent"
                    >
                      <option value="" className="bg-gray-900">Tu rol</option>
                      <option value="developer" className="bg-gray-900">Desarrollador</option>
                      <option value="designer" className="bg-gray-900">Disenador</option>
                      <option value="pm" className="bg-gray-900">Product Manager</option>
                      <option value="founder" className="bg-gray-900">Founder/CEO</option>
                      <option value="other" className="bg-gray-900">Otro</option>
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="flex-1 glass-button text-white rounded-xl py-6"
                    >
                      Atras
                    </Button>
                    <Button 
                      onClick={() => setStep(3)}
                      className="flex-1 bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-xl py-6"
                    >
                      Continuar
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 flex items-center justify-center">
                    <Check className="w-10 h-10 text-gray-900" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Bienvenido a DILAURO</h2>
                  <p className="text-white/50">
                    Tu cuenta ha sido creada. Hemos enviado un email de verificacion.
                  </p>
                  <Link href="/">
                    <Button className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-xl py-6">
                      Ir al Dashboard
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>
              )}

              <p className="text-center text-white/30 text-sm mt-6">
                Al registrarte, aceptas nuestros{' '}
                <Link href="/terminos" className="text-cyan-400 hover:underline">Terminos</Link>
                {' '}y{' '}
                <Link href="/privacidad" className="text-cyan-400 hover:underline">Privacidad</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
