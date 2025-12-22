import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import galleryBattle from '@/assets/gallery-battle.png';
import galleryHangar from '@/assets/gallery-hangar.png';
import galleryColony from '@/assets/gallery-colony.png';
import galleryCockpit from '@/assets/gallery-cockpit.png';
import gundamRx78 from '@/assets/gundam-rx78.png';
import gundamStrikeFreedom from '@/assets/gundam-strike-freedom.png';
import gundamAerial from '@/assets/gundam-aerial.png';
import gundamWingZero from '@/assets/gundam-wing-zero.png';

interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
  size: 'small' | 'large';
}

const galleryItems: GalleryItem[] = [
  { id: '1', image: galleryBattle, title: 'Space Battle', category: 'Battle Scene', size: 'large' },
  { id: '2', image: gundamRx78, title: 'RX-78-2 Gundam', category: 'Mobile Suit', size: 'small' },
  { id: '3', image: galleryHangar, title: 'Hangar Bay', category: 'Environment', size: 'small' },
  { id: '4', image: gundamStrikeFreedom, title: 'Strike Freedom', category: 'Mobile Suit', size: 'small' },
  { id: '5', image: galleryColony, title: 'Space Colony', category: 'Environment', size: 'large' },
  { id: '6', image: gundamAerial, title: 'Gundam Aerial', category: 'Mobile Suit', size: 'small' },
  { id: '7', image: galleryCockpit, title: 'Cockpit Interior', category: 'Environment', size: 'small' },
  { id: '8', image: gundamWingZero, title: 'Wing Gundam Zero', category: 'Mobile Suit', size: 'small' },
];

const GallerySection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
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

  // Close lightbox on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-32 bg-background-soft relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-circuit-pattern opacity-30" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p
            className={`text-sm font-display font-medium tracking-[0.4em] text-accent uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Koleksi Visual
          </p>
          <h2
            className={`text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Galeri <span className="text-gradient-accent">Gundam</span>
          </h2>
          <p
            className={`text-muted-foreground max-w-lg mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Jelajahi dunia visual Gundam dari berbagai seri dan era
          </p>
        </div>

        {/* Gallery Grid - Masonry-like */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden cursor-pointer bg-card border border-border hover:border-accent/50 transition-all duration-500 ${
                item.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''
              } ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? `${300 + index * 80}ms` : '0ms' }}
              onClick={() => setSelectedImage(item)}
            >
              <div className={`aspect-square ${item.size === 'large' ? 'md:aspect-square' : ''} overflow-hidden`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-xs font-display text-accent tracking-wider mb-1">{item.category}</p>
                  <p className="text-sm font-display font-bold text-white">{item.title}</p>
                </div>
              </div>

              {/* Corner accent on hover */}
              <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 bg-card border border-border flex items-center justify-center hover:border-accent transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-foreground" />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <div className="mt-4 text-center">
              <p className="text-xs font-display text-accent tracking-wider">{selectedImage.category}</p>
              <p className="text-lg font-display font-bold text-white">{selectedImage.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;