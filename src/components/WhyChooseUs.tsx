import React from 'react';
import { WHY_CHOOSE_US, TESTIMONIALS, COMPANY_INFO } from '../data/cleaningData';
import { 
  Clock, 
  Shield, 
  Leaf, 
  CalendarCheck, 
  CheckCircle2, 
  DollarSign, 
  Star, 
  Sparkles, 
  Award,
  ThumbsUp,
  MapPin,
  ExternalLink
} from 'lucide-react';

const getWhyUsIcon = (iconName: string) => {
  switch (iconName) {
    case 'Clock': return Clock;
    case 'Shield': return Shield;
    case 'Leaf': return Leaf;
    case 'CalendarCheck': return CalendarCheck;
    case 'CheckCircle2': return CheckCircle2;
    case 'DollarSign': return DollarSign;
    default: return Sparkles;
  }
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
            The ACS Janitorial Advantage
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Why Businesses Across Central Florida Trust Us
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            We combine commercial-grade technology with personalized attention to ensure every square foot of your property reflects impeccable professionalism.
          </p>
        </div>

        {/* 6 Core Benefit Cards - High Density Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY_CHOOSE_US.map((item) => {
            const IconComp = getWhyUsIcon(item.iconName);
            return (
              <div
                key={item.id}
                id={`why-us-card-${item.id}`}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-800 border border-green-200">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center gap-1 text-[11px] font-bold text-green-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Client Reviews / Trust Bar */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="text-lg font-black text-slate-900 flex items-center justify-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>What Our Clients Say</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified feedback from local business owners and property managers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t, index) => (
              <div 
                key={index} 
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{t.comment}"
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                    <p className="text-[10px] text-slate-500">{t.role}, {t.company}</p>
                  </div>
                  <span className="text-[10px] font-medium text-slate-500 flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-blue-600" />
                    {t.city}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Google Reviews Callout */}
          <div className="mt-6 text-center">
            <a
              id="why-us-google-reviews-btn"
              href={COMPANY_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
            >
              <span>Read More Reviews & View Photos on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

