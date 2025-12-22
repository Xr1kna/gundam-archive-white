import { Crosshair, Shield, Zap } from 'lucide-react';
import heroGundam from '@/assets/hero-gundam.png';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Tech Circuit Pattern Background */}
      <div className="absolute inset-0 bg-circuit-pattern" />
      
      {/* Animated scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent animate-[scan_4s_ease-in-out_infinite]" />
      </div>

      {/* Corner Tech Accents */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-accent/40" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-accent/40" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-primary/40" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-primary/40" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-32">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-4">
              <p className="text-sm font-display font-medium tracking-[0.4em] text-accent uppercase opacity-0 animate-fade-in-up">
                Mobile Suit
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold tracking-tight text-foreground opacity-0 animate-fade-in-up animation-delay-100">
                THE FUTURE
                <br />
                <span className="text-gradient-primary">IS NOW.</span>
              </h1>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0 leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
              Menjelajahi semesta Mobile Suit Gundam. Temukan sejarah, inovasi, dan warisan legenda mekanik terbesar sepanjang masa.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start opacity-0 animate-fade-in-up animation-delay-300">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">18.0m</p>
                  <p className="text-xs text-muted-foreground">Height</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">43.4t</p>
                  <p className="text-xs text-muted-foreground">Weight</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded bg-gundam-blue/10 flex items-center justify-center">
                  <Crosshair className="w-4 h-4 text-gundam-blue" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Beam Rifle</p>
                  <p className="text-xs text-muted-foreground">Main Weapon</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in-up animation-delay-400">
              <a
                href="#mobile-suits"
                className="group inline-flex items-center justify-center px-8 py-4 text-sm font-display font-medium tracking-wider bg-foreground text-background hover:bg-accent transition-all duration-300 hover:shadow-glow-cyan"
              >
                Jelajahi Sekarang
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-display font-medium tracking-wider border-2 border-accent/50 text-foreground hover:border-accent hover:bg-accent/5 transition-all duration-300"
              >
                Lihat Timeline
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative order-1 lg:order-2 flex items-center justify-center">
            <div className="relative w-full max-w-lg lg:max-w-xl">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/20 via-transparent to-primary/10 blur-3xl scale-110" />
              
              {/* Hexagon frame decorations */}
              <div className="absolute -top-8 -right-8 w-40 h-40 border border-accent/30 rotate-12 opacity-0 animate-fade-in animation-delay-500" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 border border-primary/30 -rotate-12 opacity-0 animate-fade-in animation-delay-600" />
              
              {/* Tech grid overlay */}
              <div className="absolute inset-0 bg-tech-pattern opacity-30" />
              
              {/* Main image with glow */}
              <div className="relative animate-float">
                <img
                  src={heroGundam}
                  alt="RX-78-2 Gundam - The Original Mobile Suit"
                  className="w-full h-auto object-contain drop-shadow-2xl opacity-0 animate-fade-in-up animation-delay-200"
                />
                
                {/* Animated glow ring */}
                <div className="absolute inset-0 rounded-full border-2 border-accent/20 animate-pulse-glow scale-90" />
              </div>

              {/* Model info badge - Enhanced */}
              <div className="absolute bottom-8 left-0 bg-card/90 backdrop-blur-md border border-accent/30 px-6 py-4 opacity-0 animate-slide-left animation-delay-600 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-12 bg-gradient-to-b from-accent to-primary rounded-full" />
                  <div>
                    <p className="text-xs font-display font-medium tracking-[0.2em] text-accent">MODEL</p>
                    <p className="text-xl font-display font-bold text-foreground">RX-78-2</p>
                    <p className="text-xs text-muted-foreground">Federation Prototype</p>
                  </div>
                </div>
              </div>

              {/* Status indicator */}
              <div className="absolute top-8 right-0 bg-card/90 backdrop-blur-md border border-primary/30 px-4 py-2 opacity-0 animate-slide-right animation-delay-700">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-display font-medium text-foreground">OPERATIONAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0 animate-fade-in animation-delay-800">
        <span className="text-xs font-display font-medium tracking-[0.3em] text-accent uppercase">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-accent via-primary to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;