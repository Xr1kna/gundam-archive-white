import { useEffect, useRef, useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import newsGunpla from '@/assets/news-gunpla.png';
import newsAnime from '@/assets/news-anime.png';
import newsGame from '@/assets/news-game.png';

interface NewsItem {
  id: string;
  image: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  featured?: boolean;
}

const newsItems: NewsItem[] = [
  {
    id: '1',
    image: newsAnime,
    category: 'Anime',
    title: 'Gundam SEED FREEDOM Memecahkan Rekor Box Office',
    excerpt: 'Film terbaru dari franchise Cosmic Era berhasil meraih pendapatan tertinggi dalam sejarah film Gundam.',
    date: '15 Des 2024',
    featured: true,
  },
  {
    id: '2',
    image: newsGunpla,
    category: 'Gunpla',
    title: 'Perfect Grade Unleashed: Unicorn Gundam 2.0',
    excerpt: 'Bandai mengumumkan kit Gunpla paling detail dengan sistem LED terintegrasi dan transformasi penuh.',
    date: '12 Des 2024',
  },
  {
    id: '3',
    image: newsGame,
    category: 'Game',
    title: 'Mobile Suit Gundam: Battle Operation 3 Diumumkan',
    excerpt: 'Game pertarungan mecha next-gen hadir dengan grafis Unreal Engine 5 dan multiplayer 100 pemain.',
    date: '10 Des 2024',
  },
];

const NewsSection = () => {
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

  const featuredNews = newsItems.find((item) => item.featured);
  const otherNews = newsItems.filter((item) => !item.featured);

  return (
    <section
      id="news"
      ref={sectionRef}
      className="py-32 bg-background relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="space-y-4">
            <p
              className={`text-sm font-display font-medium tracking-[0.4em] text-accent uppercase transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Berita Terkini
            </p>
            <h2
              className={`text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              News & <span className="text-gradient-primary">Updates</span>
            </h2>
          </div>

          <a
            href="#"
            className={`group inline-flex items-center gap-2 text-sm font-display font-medium text-accent hover:text-primary transition-colors ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Lihat Semua Berita
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured News */}
          {featuredNews && (
            <article
              className={`group bg-card border border-border hover:border-accent/50 hover:shadow-glow-cyan transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? '300ms' : '0ms' }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1">
                  <span className="text-xs font-display font-bold tracking-wider">{featuredNews.category}</span>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-display">{featuredNews.date}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-foreground group-hover:text-accent transition-colors">
                  {featuredNews.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {featuredNews.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-display font-medium text-accent hover:text-primary transition-colors"
                >
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          )}

          {/* Other News */}
          <div className="space-y-6">
            {otherNews.map((news, index) => (
              <article
                key={news.id}
                className={`group flex gap-6 bg-card border border-border hover:border-primary/50 hover:shadow-card transition-all duration-500 p-4 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: isVisible ? `${400 + index * 100}ms` : '0ms' }}
              >
                <div className="w-32 h-24 flex-shrink-0 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-display font-medium text-primary">{news.category}</span>
                    <span className="text-xs text-muted-foreground">{news.date}</span>
                  </div>
                  <h4 className="text-sm font-display font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {news.title}
                  </h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {news.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
