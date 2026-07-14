import { useState, useEffect } from 'react';
import { siteData } from '../../data/siteData';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple intersection observer alternative for active section
      const sections = ['home', 'projects', 'services', 'about', 'process', 'faq', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-luxury-black/95 backdrop-blur-sm border-b border-signature-gold/20 py-3 md:py-2' : 'bg-transparent py-4 md:py-4'}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex-shrink-0 z-50" aria-label="Altore Builders Home">
            <picture>
              <source media="(min-width: 768px)" srcSet={siteData.assets.headerLogo} />
              <img src={siteData.assets.mobileLogo} alt="Altore Builders Logo" className="w-[48px] h-[48px] md:w-[64px] md:h-[64px] object-contain" />
            </picture>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className={`text-[14px] font-medium tracking-wide transition-colors ${activeSection === link.href.substring(1) ? 'text-signature-gold' : 'text-soft-white hover:text-signature-gold'}`}
              >
                {link.label}
              </a>
            ))}
            <a 
              href="#contact" 
              className="px-6 py-2.5 border border-signature-gold text-signature-gold hover:bg-signature-gold hover:text-luxury-black transition-colors rounded-sm text-[14px] font-medium uppercase tracking-wider ml-4"
            >
              Free Consultation
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 text-soft-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center -mr-3"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* True Full-Screen Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-menu"
          className="fixed inset-0 w-full min-h-[100dvh] bg-[#090A0B] z-[9999] flex flex-col md:hidden overflow-y-auto"
        >
          {/* Top Row inside menu matching header height (approx 72px) */}
          <div className="flex justify-between items-center px-5 h-[72px] border-b border-signature-gold/10 flex-shrink-0">
            <img src={siteData.assets.mobileLogo} alt="Altore Builders" className="w-[48px] h-[48px] object-contain" />
            <button 
              className="text-soft-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center -mr-3"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close Menu"
            >
              <X size={28} />
            </button>
          </div>

          <div className="flex flex-col items-center flex-grow pt-10 pb-8 px-5">
            <nav className="flex flex-col items-center gap-[24px] w-full mb-10">
              {navLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href}
                  className={`text-[24px] leading-[1.3] font-heading w-full text-center ${activeSection === link.href.substring(1) ? 'text-signature-gold' : 'text-soft-white'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a 
              href="#contact" 
              className="w-full max-w-[320px] h-[54px] flex items-center justify-center border border-signature-gold text-signature-gold rounded-sm font-semibold uppercase tracking-wider text-[15px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Free Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
