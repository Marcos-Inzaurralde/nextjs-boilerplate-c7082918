'use client';

export default function Partners() {
  const platforms = [
    { name: 'Windows', logo: '🪟' },
    { name: 'macOS', logo: '🍎' },
    { name: 'Linux', logo: '🐧' },
    { name: 'Android', logo: '🤖' },
    { name: 'iOS', logo: '🍎' },
  ];

  return (
    <section className="relative w-full py-20 bg-gray-950 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="text-center mb-16">
          <p className="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-widest mb-4">
            Integrado con los gigantes
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Compatibilidad Universal
          </h2>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {platforms.map((platform) => (
            <div 
              key={platform.name}
              className="flex flex-col items-center justify-center p-6 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-white/10 transition-all duration-300"
            >
              <span className="text-4xl mb-3">{platform.logo}</span>
              <span className="text-sm md:text-base font-semibold text-slate-300">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
