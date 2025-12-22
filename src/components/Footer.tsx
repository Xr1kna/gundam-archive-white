const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Twitter', href: '#' },
    { name: 'Instagram', href: '#' },
    { name: 'YouTube', href: '#' },
  ];

  const footerLinks = [
    { name: 'Mobile Suits', href: '#mobile-suits' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Galeri', href: '#gallery' },
    { name: 'Berita', href: '#news' },
  ];

  return (
    <footer className="py-16 bg-background border-t border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-lg font-bold tracking-[0.3em] text-foreground">
              GUNDAM
            </span>
            <span className="text-xs text-muted-foreground tracking-wider">
              Fan Community
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                aria-label={link.name}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-border" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>
            © {currentYear} GUNDAM Fan Site. Semua hak cipta dilindungi.
          </p>
          <p>
            Gundam adalah merek dagang milik Sotsu Agency dan Sunrise Inc.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
