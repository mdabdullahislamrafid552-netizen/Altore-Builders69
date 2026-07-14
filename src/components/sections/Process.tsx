import { siteData } from '../../data/siteData';

export default function Process() {
  return (
    <section id="process" className="bg-luxury-black py-20 md:py-24 overflow-hidden border-y border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mb-16 md:mb-24 text-center">
          <p className="text-brand-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-4">
            Our Process
          </p>
          <h2 className="text-[38px] md:text-[56px] font-heading mb-6 leading-tight text-text-on-dark">
            From Vision to a Space Built for You.
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto pl-2 md:pl-0">
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute top-[36px] left-[5%] right-[5%] h-[1px] bg-brand-gold/55"></div>
          
          {/* Mobile Timeline Line */}
          <div className="md:hidden absolute top-[36px] bottom-[36px] left-[36px] w-[1px] bg-brand-gold/55"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-8 relative z-10">
            {siteData.process.map((step, idx) => (
              <div key={idx} className="relative flex md:flex-col items-start md:items-center group">
                <div className="flex-shrink-0 w-[64px] h-[64px] md:w-[72px] md:h-[72px] rounded-full bg-luxury-black border border-brand-gold flex items-center justify-center text-brand-gold font-heading text-xl md:text-2xl md:mb-10 group-hover:bg-brand-gold group-hover:text-luxury-black transition-colors duration-500 z-10 mr-5 md:mr-0 shadow-sm relative md:static -ml-1 md:ml-0">
                  0{idx + 1}
                </div>
                
                <div className="md:text-center pt-2 md:pt-0">
                  <h3 className="text-xl md:text-[22px] font-heading mb-2 md:mb-3 text-text-on-dark font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-muted-on-dark text-[15px] md:text-base leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
