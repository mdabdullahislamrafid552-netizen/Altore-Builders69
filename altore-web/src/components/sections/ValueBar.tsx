import { siteData } from '../../data/siteData';
import { PenTool, Hammer, ShieldCheck, MapPin } from 'lucide-react';

export default function ValueBar() {
  const icons = [PenTool, Hammer, ShieldCheck, MapPin];

  return (
    <div className="bg-rich-charcoal border-y border-signature-gold/20 relative z-20 w-full md:-mt-12 md:mx-auto md:max-w-6xl md:rounded-sm shadow-2xl">
      <div className="grid grid-cols-1 min-[340px]:grid-cols-2 md:grid-cols-4 md:divide-x divide-signature-gold/10 py-2 md:py-0">
        {siteData.valueProps.map((value, idx) => {
          const Icon = icons[idx];
          return (
            <div key={idx} className="flex flex-col items-center justify-center py-6 px-4 md:p-10 text-center group">
              <Icon strokeWidth={1} className="w-[26px] h-[26px] md:w-[36px] md:h-[36px] text-signature-gold mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="text-soft-white font-medium text-[12px] md:text-[14px] tracking-wider uppercase">{value}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}
