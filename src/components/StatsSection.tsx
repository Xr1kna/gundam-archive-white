import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  color: 'accent' | 'primary' | 'gundam-blue';
}

const stats: Stat[] = [
  { value: 45, suffix: '+', label: 'Tahun Sejarah', color: 'accent' },
  { value: 50, suffix: '+', label: 'Seri Anime', color: 'primary' },
  { value: 200, suffix: '+', label: 'Mobile Suits', color: 'gundam-blue' },
  { value: 25, suffix: 'B+', label: 'USD Revenue', color: 'accent' },
];

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts(stats.map((stat) => Math.floor(stat.value * easeOut)));

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounts(stats.map((stat) => stat.value));
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isVisible]);

  const getColorClasses = (color: Stat['color']) => {
    switch (color) {
      case 'accent':
        return 'from-accent to-cyan-glow text-accent';
      case 'primary':
        return 'from-primary to-neon-red text-primary';
      case 'gundam-blue':
        return 'from-gundam-blue to-accent text-gundam-blue';
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-charcoal relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-tech-pattern opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-primary/5" />
      
      {/* Animated lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }}
            >
              <div className="relative">
                {/* Glow effect */}
                <div
                  className={`absolute inset-0 blur-2xl opacity-30 bg-gradient-to-t ${getColorClasses(stat.color)}`}
                  style={{ transform: 'scale(0.8)' }}
                />
                
                <p
                  className={`relative text-5xl md:text-6xl lg:text-7xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-b ${getColorClasses(stat.color)}`}
                >
                  {counts[index]}{stat.suffix}
                </p>
              </div>
              <p className="mt-3 text-sm font-display font-medium tracking-wider text-titanium uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;