import { useEffect, useRef, useState } from 'react';
import { Rocket, Tv, Calendar, Users } from 'lucide-react';
import gundamRx78 from '@/assets/gundam-rx78.png';
import gundamUnicorn from '@/assets/gundam-unicorn.png';
import gundamAerial from '@/assets/gundam-aerial.png';

const facts = [
  {
    icon: Calendar,
    value: '1979',
    label: 'Tahun Debut',
    description: 'Seri pertama "Mobile Suit Gundam" tayang',
  },
  {
    icon: Tv,
    value: '50+',
    label: 'Seri Anime',
    description: 'Berbagai seri TV, film, dan OVA',
  },
  {
    icon: Rocket,
    value: '200+',
    label: 'Mobile Suits',
    description: 'Desain unik dari berbagai timeline',
  },
  {
    icon: Users,
    value: 'Jutaan',
    label: 'Penggemar',
    description: 'Komunitas global yang terus berkembang',
  },
];

const AboutSection = () => {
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
    <section ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/5 to-transparent" />
      <div className="absolute inset-0 bg-tech-pattern opacity-30" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p
            className={`text-sm font-display font-medium tracking-[0.4em] text-accent uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Tentang
          </p>
          <h2
            className={`text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Apa itu <span className="text-gradient-accent">Gundam</span>?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              <span className="text-foreground font-semibold">Gundam</span> adalah franchise media Jepang yang 
              diciptakan oleh Yoshiyuki Tomino dan Sunrise, menampilkan robot raksasa bernama 
              <span className="text-accent font-medium"> Mobile Suits</span>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Sejak debutnya tahun 1979, Gundam telah menjadi salah satu franchise anime mecha paling 
              berpengaruh di dunia, melahirkan puluhan seri anime, manga, novel, video game, dan 
              <span className="text-primary font-medium"> Gunpla</span> (model kit plastik) yang terkenal secara global.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Tidak seperti robot super biasa, Gundam berfokus pada drama perang yang realistis, 
              mengeksplorasi tema politik, etika, dan sifat manusia di tengah konflik bersenjata.
            </p>

            {/* Highlight box */}
            <div className="p-6 bg-gradient-to-r from-accent/10 to-primary/10 border-l-4 border-accent">
              <p className="text-sm font-display font-medium text-foreground">
                "Gundam bukanlah sekadar cerita tentang robot — ini adalah cerminan 
                tentang kemanusiaan di era peperangan."
              </p>
              <p className="text-xs text-muted-foreground mt-2">— Yoshiyuki Tomino, Creator</p>
            </div>
          </div>

          {/* Image Showcase */}
          <div
            className={`relative transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-card border border-border p-4 hover:border-accent/50 transition-colors group">
                  <img
                    src={gundamRx78}
                    alt="RX-78-2 Gundam"
                    className="w-full h-40 object-contain group-hover:scale-105 transition-transform"
                  />
                  <p className="text-xs font-display text-center text-muted-foreground mt-2">Universal Century</p>
                </div>
                <div className="bg-gradient-card border border-border p-4 hover:border-primary/50 transition-colors group">
                  <img
                    src={gundamAerial}
                    alt="Gundam Aerial"
                    className="w-full h-48 object-contain group-hover:scale-105 transition-transform"
                  />
                  <p className="text-xs font-display text-center text-muted-foreground mt-2">Ad Stella</p>
                </div>
              </div>
              <div className="pt-8">
                <div className="bg-gradient-card border border-border p-4 hover:border-accent/50 transition-colors group h-full flex flex-col">
                  <img
                    src={gundamUnicorn}
                    alt="Unicorn Gundam"
                    className="w-full flex-1 object-contain group-hover:scale-105 transition-transform"
                  />
                  <p className="text-xs font-display text-center text-muted-foreground mt-2">Unicorn Era</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-accent/30" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-primary/30" />
          </div>
        </div>

        {/* Facts Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((fact, index) => (
            <div
              key={index}
              className={`group p-6 bg-card border border-border hover:border-accent/50 hover:shadow-glow-cyan transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? `${400 + index * 100}ms` : '0ms' }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <fact.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-foreground">{fact.value}</p>
                  <p className="text-sm font-medium text-accent">{fact.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{fact.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;