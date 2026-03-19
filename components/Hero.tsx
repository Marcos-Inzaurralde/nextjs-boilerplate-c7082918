'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full pt-32 pb-24 overflow-hidden bg-gray-950">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://tblzubhpwv6gdkci.public.blob.vercel-storage.com/ai-generated-Pjfg9hCIuj7mRXvGCXoNi.png"
          alt="DILAURO Hero Background"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 via-gray-950/70 to-gray-950"></div>
      </div>

      {/* Decorative blobs */}
      <div className="absolute -left-20 top-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -right-20 top-40 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8 text-center">
        {/* Badge */}
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-white/5 border border-cyan-400/30 backdrop-blur-sm">
          <span className="text-xs md:text-sm font-medium text-cyan-400 uppercase tracking-wider">
            EL FUTURO YA NO ESPERA
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black font-space-grotesk text-white mb-8 leading-tight text-balance">
          El Software Que Redefine Todo
        </h1>

        {/* Subheading */}
        <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed text-balance">
          DILAURO no es una evolución. Es una nueva dimensión. Tan avanzado que los sistemas operativos se integraron a nosotros, no al revés.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          <Button 
            className="bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-gray-900 font-bold text-base px-8 py-6 rounded-full transition-all duration-300 shadow-lg shadow-cyan-500/50"
          >
            Explorar DILAURO
          </Button>
          <Button 
            variant="outline" 
            className="border border-white/30 hover:bg-white/10 text-white font-semibold text-base px-8 py-6 rounded-full transition-all duration-300"
          >
            Ver Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
