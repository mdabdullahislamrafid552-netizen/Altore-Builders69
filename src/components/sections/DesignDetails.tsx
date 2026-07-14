import { siteData } from '../../data/siteData';
import { ArrowRight } from 'lucide-react';

export default function DesignDetails() {
  const details = [
    {
      title: "Kitchen Planning",
      image: siteData.assets.detailKitchen,
      copy: "Proper layout, measurements, ventilation, and material choices improve everyday performance."
    },
    {
      title: "Bathroom Systems",
      image: siteData.assets.detailBathroom,
      copy: "Thoughtful drainage, plumbing, waterproofing, and ventilation help protect the finished space."
    },
    {
      title: "Material & Finish Selection",
      image: siteData.assets.detailMaterials,
      copy: "Coordinated finishes create a timeless result while supporting durability and maintenance."
    }
  ];

  return (
    <section className="bg-rich-charcoal py-20 md:py-24 border-b border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mb-16 md:mb-20">
          <p className="text-brand-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-4">
            Design Details Matter
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
            <h2 className="text-[38px] md:text-[58px] font-heading leading-tight max-w-2xl text-text-on-dark">
              Great Remodeling Is Planned, Not Guessed.
            </h2>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-3 text-brand-gold hover:text-light-gold transition-colors text-[14px] uppercase tracking-wider font-semibold group pb-2 md:pb-3"
            >
              Bring Us Your Remodeling Questions
              <ArrowRight size={20} className="transform transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {details.map((detail, idx) => (
            <div key={idx} className="group">
              <div className="relative overflow-hidden h-[300px] md:h-[360px] rounded-sm mb-8 bg-luxury-black border border-brand-gold/10">
                <img 
                  src={detail.image} 
                  alt={detail.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-[26px] md:text-3xl font-heading mb-4 text-text-on-dark">{detail.title}</h3>
              <p className="text-muted-on-dark text-[15px] md:text-base leading-relaxed font-light">
                {detail.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
