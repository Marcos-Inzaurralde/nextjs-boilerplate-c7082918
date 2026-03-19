'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative w-full bg-gray-950 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold font-space-grotesk text-white mb-4">
              DILAURO
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              El software que redefine todo. Redefiniendo los límites de lo posible.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-white mb-4">Producto</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Características</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Precios</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Seguridad</Link></li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-semibold text-white mb-4">Empresa</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Sobre Nosotros</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Blog</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Empleos</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Privacidad</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Términos</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Contacto</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2024 DILAURO. Todos los derechos reservados.
          </p>
          
          {/* Social Links */}
          <div className="flex gap-4">
            <Link href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Github className="w-5 h-5 text-slate-400" />
            </Link>
            <Link href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Linkedin className="w-5 h-5 text-slate-400" />
            </Link>
            <Link href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Twitter className="w-5 h-5 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
