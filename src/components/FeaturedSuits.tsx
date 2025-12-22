import { useEffect, useRef, useState } from 'react';
import { Shield, Zap, Crosshair, User } from 'lucide-react';
import gundamRx78 from '@/assets/gundam-rx78.png';
import gundamStrikeFreedom from '@/assets/gundam-strike-freedom.png';
import gundamAerial from '@/assets/gundam-aerial.png';
import gundamUnicorn from '@/assets/gundam-unicorn.png';
import gundamZeta from '@/assets/gundam-zeta.png';
import gundamNu from '@/assets/gundam-nu.png';
import gundamWingZero from '@/assets/gundam-wing-zero.png';

interface MobileSuit {
  id: string;
  name: string;
  model: string;
  series: string;
  era: string;
  pilot: string;
  height: string;
  weight: string;
  weapon: string;
  image: string;
  accentColor: 'accent' | 'primary' | 'gundam-blue';
}

const mobileSuits: MobileSuit[] = [
  {
    id: '1',
    name: 'RX-78-2 Gundam',
    model: 'RX-78-2',
    series: 'Mobile Suit Gundam',
    era: 'Universal Century',
    pilot: 'Amuro Ray',
    height: '18.0m',
    weight: '43.4t',
    weapon: 'Beam Rifle',
    image: gundamRx78,
    accentColor: 'gundam-blue',
  },
  {
    id: '2',
    name: 'Strike Freedom',
    model: 'ZGMF-X20A',
    series: 'Gundam SEED Destiny',
    era: 'Cosmic Era',
    pilot: 'Kira Yamato',
    height: '18.88m',
    weight: '80.09t',
    weapon: 'Super DRAGOON',
    image: gundamStrikeFreedom,
    accentColor: 'accent',
  },
  {
    id: '3',
    name: 'Gundam Aerial',
    model: 'XVX-016',
    series: 'Witch from Mercury',
    era: 'Ad Stella',
    pilot: 'Suletta Mercury',
    height: '18.2m',
    weight: '44.0t',
    weapon: 'GUND-BIT',
    image: gundamAerial,
    accentColor: 'accent',
  },
  {
    id: '4',
    name: 'Unicorn Gundam',
    model: 'RX-0',
    series: 'Gundam Unicorn',
    era: 'Universal Century',
    pilot: 'Banagher Links',
    height: '19.7m',
    weight: '23.7t',
    weapon: 'Beam Magnum',
    image: gundamUnicorn,
    accentColor: 'primary',
  },
  {
    id: '5',
    name: 'Zeta Gundam',
    model: 'MSZ-006',
    series: 'Zeta Gundam',
    era: 'Universal Century',
    pilot: 'Kamille Bidan',
    height: '19.85m',
    weight: '28.7t',
    weapon: 'Beam Rifle',
    image: gundamZeta,
    accentColor: 'gundam-blue',
  },
  {
    id: '6',
    name: 'Nu Gundam',
    model: 'RX-93',
    series: "Char's Counterattack",
    era: 'Universal Century',
    pilot: 'Amuro Ray',
    height: '22.0m',
    weight: '27.9t',
    weapon: 'Fin Funnel',
    image: gundamNu,
    accentColor: 'accent',
  },
  {
    id: '7',
    name: 'Wing Gundam Zero',
    model: 'XXXG-00W0',
    series: 'Gundam Wing',
    era: 'After Colony',
    pilot: 'Heero Yuy',
    height: '16.7m',
    weight: '8.0t',
    weapon: 'Twin Buster Rifle',
    image: gundamWingZero,
    accentColor: 'primary',
  },
];

const FeaturedSuits = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getAccentClasses = (color: MobileSuit['accentColor']) => {
    switch (color) {
      case 'accent':
        return {
          border: 'hover:border-accent/50',
          glow: 'group-hover:shadow-glow-cyan',
          badge: 'bg-accent/10 text-accent',
          gradient: 'from-accent/20',
        };
      case 'primary':
        return {
          border: 'hover:border-primary/50',
          glow: 'group-hover:shadow-glow-red',
          badge: 'bg-primary/10 text-primary',
          gradient: 'from-primary/20',
        };
      case 'gundam-blue':
        return {
          border: 'hover:border-gundam-blue/50',
          glow: 'group-hover:shadow-[0_0_30px_-5px_hsl(210_75%_50%/0.4)]',
          badge: 'bg-gundam-blue/10 text-gundam-blue',
          gradient: 'from-gundam-blue/20',
        };
    }
  };

  return (
    <section
      id="mobile-suits"
      ref={sectionRef}
      className="py-32 bg-background-soft relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-circuit-pattern opacity-50" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <p
            className={`text-sm font-display font-medium tracking-[0.4em] text-accent uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Koleksi
          </p>
          <h2
            className={`text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Featured <span className="text-gradient-accent">Mobile Suits</span>
          </h2>
          <p
            className={`text-muted-foreground max-w-lg mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Unit-unit legendaris yang telah mengukir sejarah dalam semesta Gundam
          </p>
        </div>

        {/* Mobile Suits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mobileSuits.map((suit, index) => {
            const accentClasses = getAccentClasses(suit.accentColor);
            return (
              <article
                key={suit.id}
                className={`group bg-card border border-border ${accentClasses.border} ${accentClasses.glow} transition-all duration-500 cursor-pointer ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: isVisible ? `${300 + index * 80}ms` : '0ms' }}
              >
                {/* Image Container */}
                <div className={`relative aspect-square overflow-hidden bg-gradient-to-b ${accentClasses.gradient} to-transparent p-4`}>
                  {/* Tech overlay */}
                  <div className="absolute inset-0 bg-tech-pattern opacity-20" />
                  
                  <img
                    src={suit.image}
                    alt={suit.name}
                    className="relative w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Era badge */}
                  <div className={`absolute top-3 left-3 ${accentClasses.badge} backdrop-blur-sm px-3 py-1 text-xs font-display font-medium tracking-wider`}>
                    {suit.era}
                  </div>

                  {/* Model badge */}
                  <div className="absolute top-3 right-3 bg-card/80 backdrop-blur-sm px-3 py-1">
                    <span className="text-xs font-display font-bold text-foreground">
                      {suit.model}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4 border-t border-border">
                  <div>
                    <h3 className="text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {suit.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {suit.series}
                    </p>
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-accent" />
                      <span className="text-muted-foreground">{suit.pilot}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5 text-primary" />
                      <span className="text-muted-foreground">{suit.height}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-gundam-blue" />
                      <span className="text-muted-foreground">{suit.weight}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Crosshair className="w-3.5 h-3.5 text-accent" />
                      <span className="text-muted-foreground truncate">{suit.weapon}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSuits;