import { siteData } from '../../data/siteData';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-black border-t border-brand-gold/20 pt-16 md:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-12 md:mb-16">
          <div className="md:col-span-6 lg:col-span-5 flex flex-col items-start">
            <img 
              src={siteData.assets.footerLogo} 
              alt="Altore Builders Logo" 
              className="w-[80px] md:w-[160px] h-[80px] md:h-[160px] object-contain mb-6 md:mb-8" 
            />
            <p className="text-brand-gold font-heading text-[20px] md:text-2xl mb-4 md:mb-4 italic">
              {siteData.brand.tagline}
            </p>
            <p className="text-muted-on-dark text-[15px] md:text-base max-w-sm leading-relaxed">
              Altore Builders creates thoughtfully planned residential spaces through detailed design, quality craftsmanship, and a remodeling experience built around the homeowner.
            </p>
          </div>
          
          <div className="md:col-span-3 lg:col-span-3 lg:col-start-7 pt-2 md:pt-4">
            <h4 className="text-text-on-dark font-heading text-xl mb-4 md:mb-6">Navigation</h4>
            <ul className="space-y-2 md:space-y-4">
              {['Home', 'Projects', 'Services', 'Process', 'About', 'FAQ', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-muted-on-dark hover:text-brand-gold transition-colors text-[15px] md:text-base min-h-[44px] inline-flex items-center">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-3 pt-2 md:pt-4">
            <h4 className="text-text-on-dark font-heading text-xl mb-4 md:mb-6">Contact</h4>
            <div className="space-y-6 text-[15px] md:text-base text-muted-on-dark flex flex-col">
              <div>
                <a href={siteData.contact.phoneHref} className="hover:text-brand-gold transition-colors min-h-[44px] inline-flex items-center">
                  {siteData.contact.phoneDisplay}
                </a>
              </div>
              <p className="max-w-[200px] leading-relaxed">{siteData.contact.address}</p>
              <div>
                <a href={siteData.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors uppercase tracking-wider text-[13px] font-medium min-h-[44px] inline-flex items-center">
                  {siteData.contact.instagramHandle}
                </a>
              </div>
              <div>
                <a href={siteData.contact.website} className="hover:text-brand-gold transition-colors min-h-[44px] inline-flex items-center">
                  altorebuilders.com
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-elevated-surface">
          <p className="text-subtle-on-dark text-[14px] mb-4 md:mb-0">
            &copy; 2026 {siteData.brand.name}. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-3 text-subtle-on-dark hover:text-brand-gold transition-colors text-[14px] uppercase tracking-wider font-medium"
            aria-label="Back to top"
          >
            Back to top
            <div className="w-8 h-8 rounded-full border border-current flex items-center justify-center">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
