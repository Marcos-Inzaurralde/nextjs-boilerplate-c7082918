'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-6xl px-6 sm:px-8 py-4 md:py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <span className="text-2xl md:text-3xl font-bold font-space-grotesk text-white">DILAURO</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="#producto" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Producto
          </Link>
          <Link href="#tecnologia" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Tecnología
          </Link>
          <Link href="#integraciones" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Integraciones
          </Link>
          <Link href="#empresa" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Empresa
          </Link>
        </div>

        {/* CTA Button */}
        <Button 
          className="bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-gray-900 font-semibold rounded-full px-6 py-2"
        >
          Comenzar Ahora
        </Button>
      </nav>
    </header>
  );
}
