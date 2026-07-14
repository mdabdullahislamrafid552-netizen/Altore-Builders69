import { siteData } from '../../data/siteData';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90svh] md:min-h-[88vh] flex flex-col justify-center pt-24 pb-12 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={siteData.assets.heroImage} 
          alt="Luxury remodeled open-plan living space" 
          className="w-full h-full object-cover object-[65%_center] animate-[scale_20s_ease-out_forwards]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/95 via-luxury-black/70 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full flex-grow flex items-center">
        <div className="max-w-[580px] w-full opacity-0 animate-[fadeInUp_1s_ease-out_0.5s_forwards] py-8">
          <p className="text-signature-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-5 md:mb-6">
            {siteData.brand.serviceLine} &middot; {siteData.brand.location}
          </p>
          
          <h1 className="text-[clamp(42px,12vw,56px)] md:text-[64px] lg:text-[76px] font-heading text-soft-white leading-[1.1] mb-6 md:mb-8 whitespace-pre-line">
            {siteData.brand.heroTitle}
          </h1>
          
          <p className="text-[16px] md:text-lg text-cream font-light mb-8 md:mb-10 leading-relaxed max-w-[540px]">
            {siteData.brand.heroCopy}
          </p>
          
          <div className="flex flex-col min-[420px]:flex-row gap-3 min-[420px]:gap-4 w-full">
            <a 
              href="#contact" 
              className="bg-signature-gold text-luxury-black hover:bg-light-gold transition-colors w-full max-w-[320px] py-4 text-center font-semibold uppercase tracking-wider text-[15px]"
            >
              Start Your Project
            </a>
            <a 
              href="#projects" 
              className="border border-signature-gold text-signature-gold hover:bg-signature-gold/10 transition-colors w-full max-w-[320px] py-4 text-center font-semibold uppercase tracking-wider text-[15px]"
            >
              Explore Our Work
            </a>
          </div>
          
          <div className="mt-12 md:mt-20 pt-6 md:pt-8 border-t border-signature-gold/30 inline-block w-full min-[420px]:w-auto">
            <p className="text-muted-text text-[12px] md:text-[13px] tracking-[0.2em] md:tracking-[0.3em] uppercase font-medium">
              {siteData.brand.tagline.replace(/\./g, ' \u00B7 ')}
            </p>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 opacity-0 animate-[fadeIn_1s_ease-out_1.5s_forwards]">
        <span className="text-[10px] uppercase tracking-widest text-muted-text">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-signature-gold to-transparent"></div>
      </div>

      <style>{`
        @keyframes scale {
          0% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[scale_20s_ease-out_forwards\\] { animation: none; transform: scale(1); }
          .animate-\\[fadeInUp_1s_ease-out_0\\.5s_forwards\\] { animation: fadeIn 0.1s ease-out forwards; opacity: 1; transform: translateY(0); }
          .animate-\\[fadeIn_1s_ease-out_1\\.5s_forwards\\] { animation: fadeIn 0.1s ease-out forwards; opacity: 1; }
        }
      `}</style>
    </section>
  );
}
