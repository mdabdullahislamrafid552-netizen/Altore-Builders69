import { siteData } from '../../data/siteData';

export default function About() {
  return (
    <section id="about" className="bg-luxury-black py-0">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Image Side */}
        <div className="relative h-[400px] min-[480px]:h-[500px] md:h-[auto] md:min-h-[600px] overflow-hidden">
          <img 
            src={siteData.assets.altoreDifference} 
            alt="Premium residential craftsmanship" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        
        {/* Content Side */}
        <div className="flex flex-col justify-center px-5 py-16 md:px-20 lg:px-28 xl:px-32 md:py-24 bg-rich-charcoal">
          <div className="max-w-2xl mx-auto md:mx-0 w-full">
            <p className="text-brand-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-4 md:mb-6">
              The Altore Difference
            </p>
            
            <h2 className="text-[38px] md:text-[58px] font-heading mb-6 md:mb-8 leading-[1.1] text-text-on-dark">
              Built with Purpose.<br/>Crafted for Life.
            </h2>
            
            <p className="text-[16px] md:text-lg text-muted-on-dark font-light mb-8 md:mb-10 leading-relaxed">
              A beautiful remodel begins long before construction. Altore Builders combines thoughtful design, detailed planning, and skilled craftsmanship to create spaces shaped around your home, your needs, and your way of living.
            </p>
            
            <ul className="space-y-4 md:space-y-5 mb-10 md:mb-12">
              {[
                "Thoughtful, personalized design",
                "Detailed planning before construction",
                "Quality-focused craftsmanship",
                "Clear project communication",
                "One team and one coordinated process"
              ].map((point, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-brand-gold mt-2 md:mt-2.5 mr-4 md:mr-5 flex-shrink-0"></div>
                  <span className="text-muted-on-dark text-[15px] md:text-lg font-light">{point}</span>
                </li>
              ))}
            </ul>
            
            <div className="p-6 md:p-8 border-l-2 border-brand-gold bg-luxury-black/40 mb-10 md:mb-12">
              <p className="text-text-on-dark italic font-heading text-[18px] md:text-2xl leading-relaxed">
                "One team. One clear process. A space designed around your life, then built with precision."
              </p>
            </div>
            
            <div>
              <a 
                href="#contact" 
                className="inline-block bg-brand-gold text-luxury-black hover:bg-light-gold transition-colors px-10 py-4 md:py-5 text-center font-semibold uppercase tracking-wider text-[15px] w-full min-[480px]:w-auto"
              >
                Start a Conversation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
