'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const footerLinks = {
    producto: [
      { label: 'Caracteristicas', href: '/producto' },
      { label: 'Precios', href: '/precios' },
      { label: 'Seguridad', href: '/seguridad' },
      { label: 'Changelog', href: '/changelog' },
    ],
    empresa: [
      { label: 'Sobre Nosotros', href: '/empresa' },
      { label: 'Blog', href: '/blog' },
      { label: 'Empleos', href: '/empleos' },
      { label: 'Contacto', href: '/contacto' },
    ],
    recursos: [
      { label: 'Documentacion', href: '/docs' },
      { label: 'API Reference', href: '/api' },
      { label: 'Guias', href: '/guias' },
      { label: 'Status', href: '/status' },
    ],
    legal: [
      { label: 'Privacidad', href: '/privacidad' },
      { label: 'Terminos', href: '/terminos' },
      { label: 'Cookies', href: '/cookies' },
    ],
  };

  return (
    <footer className="relative w-full border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-cyan-500/10 to-transparent blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* CTA Section */}
        <div className="glass-card rounded-3xl p-12 mb-20 text-center neon-cyan">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Listo para redefinir tu flujo de trabajo?
          </h3>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            Unete a miles de empresas que ya estan experimentando el futuro del software
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/comenzar">
              <Button className="bg-gradient-to-r from-cyan-400 to-cyan-500 text-gray-900 font-semibold rounded-full px-8 py-6 hover:shadow-[0_0_30px_rgba(0,240,181,0.5)] transition-all duration-300">
                Comenzar Gratis
                <ArrowUpRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" className="glass-button text-white rounded-full px-8 py-6">
                Agendar Demo
              </Button>
            </Link>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-bold text-white mb-4 block">
              DILAURO
            </Link>
            <p className="text-white/30 text-sm leading-relaxed">
              El software que redefine todo. Construyendo el futuro, hoy.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Producto</h4>
            <ul className="space-y-3">
              {footerLinks.producto.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Recursos</h4>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-sm">
            2024 DILAURO. Todos los derechos reservados.
          </p>
          
          {/* Social Links */}
          <div className="flex gap-3">
            <Link href="#" className="p-3 rounded-xl glass-card hover:neon-cyan transition-all duration-300">
              <Github className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
            </Link>
            <Link href="#" className="p-3 rounded-xl glass-card hover:neon-magenta transition-all duration-300">
              <Linkedin className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
            </Link>
            <Link href="#" className="p-3 rounded-xl glass-card hover:neon-cyan transition-all duration-300">
              <Twitter className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
