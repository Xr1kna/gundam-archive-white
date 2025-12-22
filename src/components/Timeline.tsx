import { useEffect, useRef, useState } from 'react';

interface TimelineEvent {
  year: string;
  era: string;
  title: string;
  description: string;
  eraColor: 'uc' | 'ce' | 'as' | 'ac' | 'fc';
}

const timelineEvents: TimelineEvent[] = [
  {
    year: 'U.C. 0079',
    era: 'Universal Century',
    title: 'One Year War',
    description: 'Perang besar pertama antara Earth Federation dan Principality of Zeon. RX-78-2 Gundam pertama kali diterjunkan dan mengubah jalannya perang.',
    eraColor: 'uc',
  },
  {
    year: 'U.C. 0087',
    era: 'Universal Century',
    title: 'Gryps Conflict',
    description: 'Konflik antara AEUG dan Titans. Kamille Bidan mengendalikan Zeta Gundam dalam pertempuran epik melawan kekuatan tirani.',
    eraColor: 'uc',
  },
  {
    year: 'U.C. 0093',
    era: 'Universal Century',
    title: "Char's Counterattack",
    description: 'Pertarungan terakhir Amuro Ray melawan Char Aznable. Nu Gundam hadir sebagai simbol harapan umat manusia.',
    eraColor: 'uc',
  },
  {
    year: 'U.C. 0096',
    era: 'Universal Century',
    title: 'Laplace Incident',
    description: 'Unicorn Gundam terungkap bersama rahasia tersembunyi Laplace Box yang dapat mengubah tatanan politik dunia.',
    eraColor: 'uc',
  },
  {
    year: 'F.C. 60',
    era: 'Future Century',
    title: 'Gundam Fight',
    description: 'Turnamen pertarungan Gundam antar negara untuk menentukan pemerintahan dunia. God Gundam menjadi juara legendaris.',
    eraColor: 'fc',
  },
  {
    year: 'A.C. 195',
    era: 'After Colony',
    title: 'Operation Meteor',
    description: 'Lima pilot Gundam dikirim ke Bumi untuk melawan OZ. Wing Gundam Zero membawa kekuatan destruktif luar biasa.',
    eraColor: 'ac',
  },
  {
    year: 'C.E. 71',
    era: 'Cosmic Era',
    title: 'First Alliance-PLANT War',
    description: 'Konflik antara Natural dan Coordinator. Strike Gundam menjadi kunci perdamaian di tangan Kira Yamato.',
    eraColor: 'ce',
  },
  {
    year: 'C.E. 73',
    era: 'Cosmic Era',
    title: 'Second Alliance-PLANT War',
    description: 'Strike Freedom Gundam muncul sebagai simbol harapan dalam konflik kedua antara Earth Alliance dan ZAFT.',
    eraColor: 'ce',
  },
  {
    year: 'A.S. 122',
    era: 'Ad Stella',
    title: 'Era Teknologi GUND',
    description: 'Gundam Aerial menandai era baru teknologi GUND dan pertempuran di ruang angkasa dengan sistem yang revolusioner.',
    eraColor: 'as',
  },
];

const Timeline = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const getEraColor = (eraColor: TimelineEvent['eraColor']) => {
    switch (eraColor) {
      case 'uc':
        return {
          badge: 'bg-gundam-blue/10 text-gundam-blue border-gundam-blue/30',
          dot: 'border-gundam-blue bg-gundam-blue/20',
          line: 'from-gundam-blue',
        };
      case 'ce':
        return {
          badge: 'bg-primary/10 text-primary border-primary/30',
          dot: 'border-primary bg-primary/20',
          line: 'from-primary',
        };
      case 'as':
        return {
          badge: 'bg-accent/10 text-accent border-accent/30',
          dot: 'border-accent bg-accent/20',
          line: 'from-accent',
        };
      case 'ac':
        return {
          badge: 'bg-cyan-glow/10 text-cyan border-cyan/30',
          dot: 'border-cyan bg-cyan/20',
          line: 'from-cyan',
        };
      case 'fc':
        return {
          badge: 'bg-neon-red/10 text-neon-red border-neon-red/30',
          dot: 'border-neon-red bg-neon-red/20',
          line: 'from-neon-red',
        };
    }
  };

  return (
    <section id="timeline" className="py-32 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background-soft via-background to-background-soft" />
      <div className="absolute inset-0 bg-tech-pattern opacity-30" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <p className="text-sm font-display font-medium tracking-[0.4em] text-accent uppercase">
            Sejarah
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
            Timeline <span className="text-gradient-primary">Gundam</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Perjalanan melintasi berbagai era dalam semesta Gundam
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Center Line with gradient */}
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-primary to-gundam-blue hidden md:block" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const colors = getEraColor(event.eraColor);
              return (
                <div
                  key={index}
                  ref={(el) => (itemRefs.current[index] = el)}
                  data-index={index}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div
                    className={`flex-1 ${
                      index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'
                    } transition-all duration-700 ${
                      visibleItems.has(index)
                        ? 'opacity-100 translate-x-0'
                        : index % 2 === 0
                        ? 'opacity-0 -translate-x-8'
                        : 'opacity-0 translate-x-8'
                    }`}
                  >
                    <div className={`bg-card border border-border p-6 hover:shadow-card transition-shadow ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'} max-w-md`}>
                      {/* Era Badge */}
                      <div
                        className={`inline-block ${colors.badge} border px-3 py-1 mb-4`}
                      >
                        <span className="text-xs font-display font-medium tracking-wider">
                          {event.era}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-display font-bold text-foreground mb-2">
                        {event.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Point */}
                  <div className="hidden md:flex items-start justify-center absolute left-1/2 -translate-x-1/2">
                    <div
                      className={`relative flex flex-col items-center transition-all duration-500 ${
                        visibleItems.has(index) ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                      }`}
                    >
                      {/* Glow effect */}
                      <div className={`absolute w-8 h-8 rounded-full ${colors.dot} blur-md`} />
                      
                      {/* Dot */}
                      <div className={`relative w-5 h-5 rounded-full border-2 ${colors.dot}`} />
                      
                      {/* Year Badge */}
                      <div className="mt-3 bg-foreground text-background px-4 py-2 shadow-lg">
                        <span className="text-xs font-display font-bold tracking-wider whitespace-nowrap">
                          {event.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Year Badge */}
                  <div className="md:hidden">
                    <span className={`inline-block ${colors.badge} border px-4 py-2 text-xs font-display font-bold tracking-wider`}>
                      {event.year}
                    </span>
                  </div>

                  {/* Empty space for alignment */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;