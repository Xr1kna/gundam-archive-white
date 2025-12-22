import heroGundam from '@/assets/hero-gundam.png';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-32">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-4">
              <p className="text-sm font-medium tracking-[0.4em] text-muted-foreground uppercase opacity-0 animate-fade-in-up">
                Mobile Suit
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-foreground opacity-0 animate-fade-in-up animation-delay-100">
                THE FUTURE
                <br />
                <span className="text-primary">IS NOW.</span>
              </h1>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0 leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
              Menjelajahi semesta Mobile Suit Gundam. Temukan sejarah, inovasi, dan warisan legenda mekanik terbesar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in-up animation-delay-300">
              <a
                href="#mobile-suits"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide bg-foreground text-background hover:bg-primary transition-colors duration-300"
              >
                Jelajahi Sekarang
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide border border-border text-foreground hover:border-foreground transition-colors duration-300"
              >
                Lihat Timeline
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative order-1 lg:order-2 flex items-center justify-center">
            <div className="relative w-full max-w-lg lg:max-w-none">
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 border border-border/50 opacity-0 animate-fade-in animation-delay-400" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-primary/20 opacity-0 animate-fade-in animation-delay-500" />
              
              {/* Main image */}
              <img
                src={heroGundam}
                alt="RX-78-2 Gundam"
                className="w-full h-auto object-contain animate-float opacity-0 animate-fade-in-up animation-delay-200"
              />

              {/* Model info badge */}
              <div className="absolute bottom-8 left-0 bg-background/80 backdrop-blur-sm border border-border px-4 py-2 opacity-0 animate-slide-left animation-delay-500">
                <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground">MODEL</p>
                <p className="text-sm font-semibold text-foreground">RX-78-2</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in animation-delay-500">
        <span className="text-xs font-medium tracking-[0.3em] text-muted-foreground uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
