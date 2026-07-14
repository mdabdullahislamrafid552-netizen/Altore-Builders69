import { useState } from 'react';
import { siteData } from '../../data/siteData';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-luxury-black py-20 md:py-32">
      <div className="max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12 md:mb-20">
          <p className="text-brand-gold font-medium tracking-[0.2em] text-[13px] md:text-[14px] uppercase mb-4">
            Common Questions
          </p>
          <h2 className="text-[38px] md:text-[52px] font-heading mb-6 leading-tight text-text-on-dark">
            Planning Your Remodel.
          </h2>
        </div>

        <div className="space-y-4 md:space-y-5">
          {siteData.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`border rounded-sm transition-colors duration-300 ${isOpen ? 'border-brand-gold/30 bg-rich-charcoal' : 'border-elevated-surface bg-transparent hover:border-brand-gold/20'}`}
              >
                <button
                  className="w-full text-left px-5 md:px-8 py-5 md:py-7 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-inset rounded-sm min-h-[48px]"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-question-${idx}`}
                >
                  <span className="font-heading text-xl md:text-[22px] pr-6 md:pr-8 text-text-on-dark">{item.question}</span>
                  <ChevronDown 
                    size={24} 
                    className={`text-brand-gold flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
                  />
                </button>
                
                <div 
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-question-${idx}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-8 md:px-8 pt-0 text-muted-on-dark font-light leading-relaxed text-[15px] md:text-base">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
