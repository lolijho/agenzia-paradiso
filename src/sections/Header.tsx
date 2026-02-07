import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'HOME' },
    { href: '#servizi', label: 'SERVIZI' },
    { href: '#vendite', label: 'VENDITE' },
    { href: '#affitti', label: 'AFFITTI' },
    { href: '#blog', label: 'BLOG' },
    { href: '#contatti', label: 'CONTATTI' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-16 h-16 relative">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Sun */}
                <circle cx="75" cy="25" r="12" fill="#F4D03F" />
                {/* Hills */}
                <path d="M10 80 Q30 50 50 70 T90 60 V90 H10 Z" fill="#7CB342" />
                <path d="M0 85 Q25 60 50 75 T100 65 V100 H0 Z" fill="#558B2F" />
                {/* Houses */}
                <rect x="25" y="55" width="15" height="15" fill="#8D6E63" />
                <polygon points="25,55 32.5,45 40,55" fill="#5D4037" />
                <rect x="45" y="50" width="12" height="20" fill="#A1887F" />
                <polygon points="45,50 51,42 57,50" fill="#6D4C41" />
                <rect x="60" y="58" width="10" height="12" fill="#BCAAA4" />
                <polygon points="60,58 65,52 70,58" fill="#8D6E63" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium tracking-wider text-gray-800">AGENZIA</span>
              <span className="text-sm font-medium tracking-wider text-gray-800">IMMOBILIARE</span>
              <span className="text-sm font-medium tracking-wider text-gray-800">PARADISO</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-800 hover:text-[#7CB342] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#7CB342] transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Phone & Mobile Menu */}
          <div className="flex items-center gap-4">
            <a
              href="tel:0722320036"
              className="hidden sm:flex items-center gap-2 text-gray-800 hover:text-[#7CB342] transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="text-sm font-medium">0722 320036</span>
            </a>
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-800" />
              ) : (
                <Menu className="w-6 h-6 text-gray-800" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-gray-100 pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-800 hover:text-[#7CB342] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:0722320036"
                className="flex items-center gap-2 text-gray-800 hover:text-[#7CB342] transition-colors sm:hidden"
              >
                <Phone className="w-5 h-5" />
                <span className="text-sm font-medium">0722 320036</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
