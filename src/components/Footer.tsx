import { useState } from 'react';
import { Twitter, Instagram, Youtube, Send } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const socialLinks = [
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'YouTube', href: '#', icon: Youtube },
  ];

  const footerLinks = {
    explore: [
      { name: 'Mobile Suits', href: '#mobile-suits' },
      { name: 'Timeline', href: '#timeline' },
      { name: 'Galeri', href: '#gallery' },
      { name: 'Berita', href: '#news' },
    ],
    universe: [
      { name: 'Universal Century', href: '#' },
      { name: 'Cosmic Era', href: '#' },
      { name: 'Ad Stella', href: '#' },
      { name: 'After Colony', href: '#' },
    ],
    community: [
      { name: 'Forum', href: '#' },
      { name: 'Discord', href: '#' },
      { name: 'Gunpla Builder', href: '#' },
      { name: 'Events', href: '#' },
    ],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    setEmail('');
  };

  return (
    <footer className="bg-charcoal relative overflow-hidden">
      {/* Top accent line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />

      {/* Tech pattern */}
      <div className="absolute inset-0 bg-tech-pattern opacity-5" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <span className="text-2xl font-display font-bold tracking-[0.2em] text-white">
                GUNDAM
              </span>
              <p className="text-xs font-display text-accent tracking-wider mt-1">
                Fan Community
              </p>
            </div>
            <p className="text-sm text-titanium leading-relaxed max-w-sm">
              Komunitas penggemar Gundam Indonesia. Menjelajahi semesta Mobile Suit, berbagi passion, 
              dan membangun koneksi sesama pecinta mecha.
            </p>

            {/* Newsletter */}
            <div className="space-y-3">
              <p className="text-sm font-display font-medium text-white">Berlangganan Newsletter</p>
              <form onSubmit={handleSubmit} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email kamu"
                  className="flex-1 bg-gunmetal border border-steel/30 px-4 py-3 text-sm text-white placeholder:text-light-grey focus:outline-none focus:border-accent transition-colors"
                />
                <button
                  type="submit"
                  className="bg-accent hover:bg-cyan-glow text-charcoal px-4 py-3 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Links Columns */}
          <div className="space-y-4">
            <h4 className="text-sm font-display font-bold text-white tracking-wider">Jelajahi</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-titanium hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-display font-bold text-white tracking-wider">Universe</h4>
            <ul className="space-y-3">
              {footerLinks.universe.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-titanium hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-display font-bold text-white tracking-wider">Komunitas</h4>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-titanium hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-steel/30 to-transparent" />

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="w-10 h-10 bg-gunmetal border border-steel/30 flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
                aria-label={link.name}
              >
                <link.icon className="w-4 h-4 text-titanium" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right space-y-1">
            <p className="text-xs text-titanium">
              © {currentYear} GUNDAM Fan Site. Semua hak cipta dilindungi.
            </p>
            <p className="text-xs text-light-grey">
              Gundam adalah merek dagang milik Sotsu Agency dan Sunrise Inc.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;