import { useEffect, useRef, useState } from 'react';

interface TimelineEvent {
  year: string;
  era: string;
  title: string;
  description: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: 'U.C. 0079',
    era: 'Universal Century',
    title: 'One Year War',
    description: 'Perang besar pertama antara Earth Federation dan Principality of Zeon. RX-78-2 Gundam pertama kali diterjunkan.',
  },
  {
    year: 'U.C. 0087',
    era: 'Universal Century',
    title: 'Gryps Conflict',
    description: 'Konflik antara AEUG dan Titans. Kamille Bidan mengendalikan Zeta Gundam dalam pertempuran epik.',
  },
  {
    year: 'U.C. 0096',
    era: 'Universal Century',
    title: 'Laplace Incident',
    description: 'Unicorn Gundam terungkap bersama rahasia tersembunyi Laplace Box.',
  },
  {
    year: 'C.E. 73',
    era: 'Cosmic Era',
    title: 'Second Alliance-PLANT War',
    description: 'Strike Freedom Gundam muncul sebagai simbol harapan dalam konflik antara Earth Alliance dan ZAFT.',
  },
  {
    year: 'A.S. 122',
    era: 'Ad Stella',
    title: 'Era Teknologi GUND',
    description: 'Gundam Aerial menandai era baru teknologi GUND dan pertempuran di ruang angkasa.',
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
      { threshold: 0.3 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <p className="text-sm font-medium tracking-[0.4em] text-muted-foreground uppercase">
            Sejarah
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Timeline Gundam
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Perjalanan melintasi berbagai era dalam semesta Gundam
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-border hidden md:block" />

          {/* Timeline Items */}
          <div className="space-y-16">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                data-index={index}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                  } transition-all duration-700 ${
                    visibleItems.has(index)
                      ? 'opacity-100 translate-x-0'
                      : index % 2 === 0
                      ? 'opacity-0 -translate-x-8'
                      : 'opacity-0 translate-x-8'
                  }`}
                >
                  <div
                    className={`inline-block bg-secondary/50 px-3 py-1 mb-3 ${
                      index % 2 === 0 ? 'md:ml-auto' : ''
                    }`}
                  >
                    <span className="text-xs font-medium tracking-wider text-primary">
                      {event.era}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* Center Point */}
                <div className="hidden md:flex items-start justify-center">
                  <div
                    className={`relative flex flex-col items-center transition-all duration-500 ${
                      visibleItems.has(index) ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                  >
                    <div className="w-4 h-4 bg-background border-2 border-primary rounded-full" />
                    <div className="mt-2 bg-foreground text-background px-3 py-1">
                      <span className="text-xs font-bold tracking-wider whitespace-nowrap">
                        {event.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mobile Year Badge */}
                <div className="md:hidden">
                  <span className="inline-block bg-foreground text-background px-3 py-1 text-xs font-bold tracking-wider">
                    {event.year}
                  </span>
                </div>

                {/* Empty space for alignment */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
