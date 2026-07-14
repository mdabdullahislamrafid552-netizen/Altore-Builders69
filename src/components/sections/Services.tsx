import { siteData } from '../../data/siteData';
import { ChefHat, Bath, Home, ShowerHead, Flame, PenTool } from 'lucide-react';

export default function Services() {
  const iconMap: Record<string, React.ElementType> = {
    ChefHat, Bath, Home, ShowerHead, Flame, PenTool
  };

  return (
    <section id="services" className="bg-rich-charcoal py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16 md:w-2/3 md:mx-auto md:text-center text-left">
          <p className="text-brand-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-4">
            Our Services
          </p>
          <h2 className="text-[38px] md:text-[56px] font-heading mb-4 md:mb-6 leading-tight text-text-on-dark">
            End-to-End Remodeling Solutions.
          </h2>
          <p className="text-[16px] md:text-xl text-muted-on-dark font-light md:mx-auto max-w-2xl leading-relaxed">
            From the first idea to the final walkthrough, Altore Builders brings design, planning, and construction together through one clear process.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {siteData.services.map((service, idx) => {
            const Icon = iconMap[service.icon] || PenTool;
            return (
              <div 
                key={idx} 
                className="group border border-brand-gold/10 p-5 md:p-8 hover:border-brand-gold/30 hover:bg-elevated-surface transition-all duration-300 flex flex-col items-start h-full"
              >
                <div className="mb-4 md:mb-6 p-3 md:p-4 bg-luxury-black rounded-sm border border-brand-gold/10 group-hover:border-brand-gold/40 transition-colors">
                  <Icon size={32} strokeWidth={1} className="text-brand-gold hidden md:block" />
                  <Icon size={28} strokeWidth={1} className="text-brand-gold md:hidden" />
                </div>
                <h3 className="text-[20px] md:text-[22px] font-heading mb-3 md:mb-4 text-text-on-dark">{service.title}</h3>
                <p className="text-muted-on-dark text-[15px] md:text-base leading-relaxed font-light flex-grow">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
