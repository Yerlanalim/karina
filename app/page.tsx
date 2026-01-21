'use client';

import { useState, useEffect } from 'react';
import InvitationForm from '@/components/InvitationForm';

// Казахский орнамент SVG компонент
const KazakhOrnament = ({ className = '' }: { className?: string }) => (
  <svg 
    viewBox="0 0 200 20" 
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M0 10 Q10 0 20 10 T40 10 T60 10 T80 10 T100 10 T120 10 T140 10 T160 10 T180 10 T200 10" 
      stroke="currentColor" 
      strokeWidth="1"
      opacity="0.6"
    />
    <circle cx="50" cy="10" r="3" fill="currentColor" opacity="0.4" />
    <circle cx="100" cy="10" r="4" fill="currentColor" opacity="0.6" />
    <circle cx="150" cy="10" r="3" fill="currentColor" opacity="0.4" />
    {/* Ромбы - традиционный элемент */}
    <path d="M95 10 L100 5 L105 10 L100 15 Z" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.5" />
  </svg>
);

// Декоративная рамка
const DecorativeFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="relative">
    {/* Угловые элементы */}
    <div className="absolute -top-3 -left-3 w-12 h-12 border-l-2 border-t-2 border-gold-500/50" />
    <div className="absolute -top-3 -right-3 w-12 h-12 border-r-2 border-t-2 border-gold-500/50" />
    <div className="absolute -bottom-3 -left-3 w-12 h-12 border-l-2 border-b-2 border-gold-500/50" />
    <div className="absolute -bottom-3 -right-3 w-12 h-12 border-r-2 border-b-2 border-gold-500/50" />
    {children}
  </div>
);

// Floating particles component
const FloatingParticles = () => {
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      left: string;
      delay: string;
      duration: string;
      size: string;
    }>
  >([]);

  useEffect(() => {
    // Генерируем частицы только на клиенте, чтобы избежать гидрационного рассинхрона.
    const nextParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${15 + Math.random() * 10}s`,
      size: `${2 + Math.random() * 3}px`,
    }));

    setParticles(nextParticles);
  }, []);

  if (particles.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute bottom-0 rounded-full bg-gold-500/30"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            animation: `floatParticle ${particle.duration} ease-in-out infinite`,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  );
};

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="relative min-h-screen">
      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* Hero Section with Mountains */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Mountains */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1571167530149-c1105da4c2c7?q=80&w=2076&auto=format&fit=crop')`,
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 mountain-overlay" />
          
          {/* Kazakh Pattern Overlay */}
          <div className="absolute inset-0 kazakh-ornament opacity-30" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 py-20 max-w-4xl mx-auto">
          {/* Top Ornament */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <KazakhOrnament className="w-48 mx-auto text-gold-500" />
          </div>

          {/* Main Title */}
          <div className={`transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="font-body text-gold-400/80 text-sm tracking-[0.3em] uppercase mb-4">
              Приглашение на юбилей
            </p>
            
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-gold-gradient mb-6 hero-title">
              70
            </h1>
            
            <p className="font-display text-xl md:text-2xl text-cream/90 italic mb-2">
              лет
            </p>
          </div>

          {/* Name */}
          <div className={`mt-12 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-cream font-light tracking-wide hero-subtitle">
              Валерий Александрович
            </h2>
            <h2 className="font-accent text-4xl md:text-5xl lg:text-6xl text-gold-gradient font-medium mt-2 tracking-wide">
              Маштаков
            </h2>
          </div>

          {/* Bottom Ornament */}
          <div className={`mt-12 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <KazakhOrnament className="w-48 mx-auto text-gold-500 rotate-180" />
          </div>

          {/* Scroll Indicator */}
          <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex flex-col items-center gap-2 animate-float">
              <span className="text-gold-500/60 text-xs tracking-[0.2em] uppercase">Листайте вниз</span>
              <svg className="w-6 h-6 text-gold-500/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Invitation Text Section */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-midnight via-deep-navy to-charcoal">
        <div className="max-w-3xl mx-auto">
          <DecorativeFrame>
            <div className="glass-card rounded-lg p-8 md:p-12">
              <div className="text-center space-y-8">
                {/* Greeting */}
                <div className="space-y-6">
                  <p className="font-display text-2xl md:text-3xl text-gold-400 italic">
                    Дорогие друзья, близкие, коллеги!
                  </p>
                  
                  <div className="elegant-divider" />
                  
                  <p className="font-body text-lg md:text-xl text-cream/85 leading-relaxed">
                    С огромной радостью приглашаю вас разделить со мной особенный вечер — 
                    празднование моего <span className="text-gold-400 font-medium">70-летнего юбилея</span>.
                  </p>
                  
                  <p className="font-body text-lg md:text-xl text-cream/85 leading-relaxed">
                    Этот вечер — про путь, любовь к жизни, юмор и людей, которые рядом.
                  </p>
                  
                  <p className="font-body text-lg md:text-xl text-cream/85 leading-relaxed">
                    Буду рад увидеть вас в тёплой атмосфере, с музыкой и улыбками.
                  </p>
                </div>

                {/* Signature */}
                <div className="pt-6">
                  <p className="font-body text-cream/60 text-sm tracking-wide uppercase mb-3">
                    С уважением
                  </p>
                  <p className="font-accent text-2xl text-gold-400 italic">
                    Валерий Александрович Маштаков
                  </p>
                </div>
              </div>
            </div>
          </DecorativeFrame>
        </div>
      </section>

      {/* Date & Location Section */}
      <section className="relative py-20 px-6 bg-charcoal">
        {/* Subtle pattern */}
        <div className="absolute inset-0 kazakh-ornament opacity-10" />
        
        <div className="relative max-w-4xl mx-auto">
          <h3 className="font-display text-3xl md:text-4xl text-center text-gold-gradient mb-16">
            Время и место
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Date Card */}
            <div className="glass-card rounded-lg p-8 text-center group hover:border-gold-500/40 transition-all duration-500">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-gold-500/30 flex items-center justify-center group-hover:border-gold-500/60 transition-colors">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="font-display text-4xl md:text-5xl text-cream mb-2">14</p>
              <p className="font-body text-xl text-gold-400 mb-1">февраля 2026</p>
              <p className="font-body text-cream/60">Суббота</p>
              <div className="mt-4 pt-4 border-t border-gold-500/20">
                <p className="font-display text-3xl text-gold-400">16:58</p>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-card rounded-lg p-8 text-center group hover:border-gold-500/40 transition-all duration-500">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-gold-500/30 flex items-center justify-center group-hover:border-gold-500/60 transition-colors">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="font-display text-2xl md:text-3xl text-cream mb-2">Villa dei Fiori</p>
              <p className="font-body text-gold-400/80 mb-4">Ресторан</p>
              <p className="font-body text-cream/70">
                проспект Аль-Фараби, 140а
              </p>
              <p className="font-body text-cream/50 text-sm mt-1">
                Алматы, Казахстан
              </p>
              <a 
                href="https://2gis.kz/almaty/search/Villa%20dei%20Fiori%20проспект%20Аль-Фараби%20140а"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-gold-500 hover:text-gold-400 transition-colors text-sm"
              >
                <span>Открыть на карте</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* Dress Code */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full border border-gold-500/20 bg-midnight/50">
              <span className="text-cream/60 text-sm tracking-wide uppercase">Дресс-код:</span>
              <span className="text-gold-400 font-display text-lg">комфортный, casual</span>
            </div>
          </div>
        </div>
      </section>

      {/* Important Note */}
      <section className="py-16 px-6 bg-gradient-to-b from-charcoal to-deep-navy">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block px-6 py-4 rounded-lg bg-gold-500/10 border border-gold-500/20">
            <p className="font-body text-cream/80 leading-relaxed">
              В связи с ограниченным количеством мест<br />
              приглашение рассчитано на <span className="text-gold-400 font-medium">одного гостя</span>.
            </p>
            <p className="font-body text-cream/50 text-sm mt-2">
              Спасибо за понимание!
            </p>
          </div>
        </div>
      </section>

      {/* RSVP Form Section */}
      <section className="py-24 px-6 bg-deep-navy">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <KazakhOrnament className="w-32 mx-auto text-gold-500 mb-6" />
            <h3 className="font-display text-3xl md:text-4xl text-gold-gradient mb-4">
              Подтвердите участие
            </h3>
            <p className="font-body text-cream/60">
              Пожалуйста, заполните форму ниже
            </p>
          </div>

          <InvitationForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-midnight border-t border-gold-500/10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Contact */}
          <p className="font-body text-cream/50 text-sm mb-2">
            По всем вопросам:
          </p>
          <a 
            href="tel:+77753950010" 
            className="font-body text-gold-400 hover:text-gold-300 transition-colors text-lg"
          >
            Гульфайрус: +7 775 395 0010
          </a>

          {/* Divider */}
          <div className="elegant-divider my-10" />

          {/* Closing */}
          <p className="font-display text-xl text-cream/70 italic mb-4">
            С теплом и ожиданием встречи
          </p>
          <p className="font-accent text-2xl text-gold-gradient">
            Ваш Валерий Александрович
          </p>

          {/* Bottom Ornament */}
          <div className="mt-10">
            <KazakhOrnament className="w-24 mx-auto text-gold-500/40" />
          </div>

          {/* Year */}
          <p className="mt-8 text-cream/30 text-xs tracking-widest">
            MMXXVI
          </p>
        </div>
      </footer>
    </main>
  );
}
