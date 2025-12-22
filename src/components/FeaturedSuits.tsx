import { useEffect, useRef, useState } from 'react';
import gundamRx78 from '@/assets/gundam-rx78.png';
import gundamStrikeFreedom from '@/assets/gundam-strike-freedom.png';
import gundamAerial from '@/assets/gundam-aerial.png';
import gundamUnicorn from '@/assets/gundam-unicorn.png';

interface MobileSuit {
  id: string;
  name: string;
  model: string;
  series: string;
  image: string;
}

const mobileSuits: MobileSuit[] = [
  {
    id: '1',
    name: 'Gundam',
    model: 'RX-78-2',
    series: 'Mobile Suit Gundam',
    image: gundamRx78,
  },
  {
    id: '2',
    name: 'Strike Freedom',
    model: 'ZGMF-X20A',
    series: 'Gundam SEED Destiny',
    image: gundamStrikeFreedom,
  },
  {
    id: '3',
    name: 'Gundam Aerial',
    model: 'XVX-016',
    series: 'Witch from Mercury',
    image: gundamAerial,
  },
  {
    id: '4',
    name: 'Unicorn Gundam',
    model: 'RX-0',
    series: 'Gundam Unicorn',
    image: gundamUnicorn,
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

  return (
    <section
      id="mobile-suits"
      ref={sectionRef}
      className="py-32 bg-background-soft"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <p
            className={`text-sm font-medium tracking-[0.4em] text-muted-foreground uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Koleksi
          </p>
          <h2
            className={`text-4xl md:text-5xl font-bold tracking-tight text-foreground transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Featured Mobile Suits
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
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mobileSuits.map((suit, index) => (
            <article
              key={suit.id}
              className={`group bg-background border border-border hover:shadow-hover transition-all duration-500 cursor-pointer ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? `${300 + index * 100}ms` : '0ms' }}
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-secondary/50 to-background p-6">
                <img
                  src={suit.image}
                  alt={suit.name}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Model badge */}
                <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1">
                  <span className="text-xs font-medium tracking-wider text-muted-foreground">
                    {suit.model}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 border-t border-border">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {suit.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {suit.series}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSuits;
