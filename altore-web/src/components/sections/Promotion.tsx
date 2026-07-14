import { siteData } from '../../data/siteData';

export default function Promotion() {
  if (!siteData.promotion.enabled) return null;

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-luxury-black border-y border-signature-gold/10">
      <div className="absolute inset-0 z-0">
        <img 
          src={siteData.assets.offerBackground} 
          alt="Kitchen Remodel Before and After" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-luxury-black/90 md:bg-luxury-black/80"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <div className="inline-block border border-signature-gold/40 px-6 py-2 mb-6 md:mb-8 bg-luxury-black/60 backdrop-blur-sm rounded-sm">
          <p className="text-signature-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase">
            Limited-Time Remodeling Offer
          </p>
        </div>
        
        <h2 className="text-[38px] md:text-7xl font-heading text-soft-white mb-4 md:mb-6 leading-tight">
          {siteData.promotion.headline}
        </h2>
        
        <p className="text-[18px] md:text-3xl text-cream font-light mb-8 italic leading-relaxed">
          Plus: {siteData.promotion.secondary}
        </p>

        <p className="text-signature-gold text-[13px] md:text-[15px] uppercase tracking-[0.15em] mb-10 md:mb-12 font-medium px-4">
          {siteData.promotion.appliesTo}
        </p>
        
        <a 
          href="#contact" 
          className="inline-block bg-signature-gold text-luxury-black hover:bg-light-gold transition-colors px-8 md:px-12 py-4 md:py-5 text-center font-semibold uppercase tracking-wider text-[15px] mb-8 md:mb-10 w-full min-[480px]:w-auto"
        >
          Claim Your Free Consultation
        </a>
        
        <p className="text-[13px] md:text-[14px] text-muted-text/80 max-w-2xl mx-auto leading-relaxed">
          {siteData.promotion.disclaimer}
        </p>
      </div>
    </section>
  );
}
