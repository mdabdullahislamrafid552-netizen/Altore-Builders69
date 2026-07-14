import { siteData } from '../../data/siteData';
import { ArrowRight } from 'lucide-react';

export default function FeaturedWork() {
  return (
    <section id="projects" className="bg-luxury-black py-20 md:py-[120px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16 md:w-2/3">
          <p className="text-brand-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-4">
            FEATURED WORK
          </p>
          <h2 className="text-[38px] md:text-[58px] font-heading mb-6 leading-[1.1] text-text-on-dark">
            Spaces Designed Around the Way You Live.
          </h2>
          <p className="text-[16px] md:text-lg text-muted-on-dark font-light max-w-xl leading-relaxed">
            Explore thoughtful transformations where design, planning, and craftsmanship come together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-12">
          {/* Main Large Card */}
          <div className="md:col-span-7 group relative overflow-hidden bg-rich-charcoal h-[400px] md:h-[720px] rounded-sm border border-brand-gold/10">
            <img 
              src={siteData.assets.projectKitchen} 
              alt="Kitchen Transformation" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/95 via-luxury-black/20 to-transparent pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
              <h3 className="text-text-on-dark font-heading text-[28px] md:text-4xl mb-2 md:mb-3">Kitchen Transformations</h3>
              <div className="flex items-center gap-4 text-brand-gold text-[13px] md:text-[14px] uppercase tracking-wider font-semibold">
                <span>View Project</span>
                <ArrowRight size={16} className="transform transition-transform group-hover:translate-x-2" />
              </div>
            </div>
          </div>

          {/* Side Cards */}
          <div className="md:col-span-5 flex flex-col gap-4 md:gap-6">
            <div className="group relative overflow-hidden bg-rich-charcoal h-[320px] md:h-[348px] rounded-sm flex-1 border border-brand-gold/10">
              <img 
                src={siteData.assets.projectBathroom} 
                alt="Bathroom Retreat" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/95 via-luxury-black/20 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 p-5 md:p-6 w-full">
                <h3 className="text-text-on-dark font-heading text-[26px] md:text-3xl mb-2 md:mb-3">Bathroom Retreats</h3>
                <div className="flex items-center gap-4 text-brand-gold text-[13px] md:text-[14px] uppercase tracking-wider font-semibold">
                  <span>View Project</span>
                  <ArrowRight size={16} className="transform transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden bg-rich-charcoal h-[320px] md:h-[348px] rounded-sm flex-1 border border-brand-gold/10">
              <img 
                src={siteData.assets.projectWholeHome} 
                alt="Whole-Home Remodeling" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/95 via-luxury-black/20 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 p-5 md:p-6 w-full">
                <h3 className="text-text-on-dark font-heading text-[26px] md:text-3xl mb-2 md:mb-3">Whole-Home Remodeling</h3>
                <div className="flex items-center gap-4 text-brand-gold text-[13px] md:text-[14px] uppercase tracking-wider font-semibold">
                  <span>View Project</span>
                  <ArrowRight size={16} className="transform transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Chimney Before/After Card */}
          <div className="md:col-span-12 group relative overflow-hidden bg-rich-charcoal aspect-[4/3] md:aspect-auto md:h-[500px] rounded-sm border border-brand-gold/10">
             <img 
                src={siteData.assets.projectChimney} 
                alt="Chimney Restoration Before and After" 
                className="w-full h-full object-cover md:object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/95 via-luxury-black/20 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                <h3 className="text-text-on-dark font-heading text-[28px] md:text-4xl mb-2 md:mb-3">Chimney Restoration</h3>
                <div className="flex items-center gap-4 text-brand-gold text-[13px] md:text-[14px] uppercase tracking-wider font-semibold">
                  <span>View Project</span>
                  <ArrowRight size={16} className="transform transition-transform group-hover:translate-x-2" />
                </div>
              </div>
          </div>
        </div>

        <div className="text-center mt-8 md:mt-10">
          <a 
            href="#contact" 
            className="inline-block border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-luxury-black transition-colors w-full md:w-auto px-10 py-4 md:py-5 text-center font-semibold uppercase tracking-wider text-[15px]"
          >
            Discuss a Similar Project
          </a>
        </div>
      </div>
    </section>
  );
}
