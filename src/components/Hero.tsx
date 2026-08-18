import React from 'react';
import { COMPANY_INFO } from '../data/cleaningData';
import { 
  Phone, 
  MessageSquare, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  MapPin, 
  Clock,
  Award
} from 'lucide-react';

interface HeroProps {
  onOpenQuote?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section id="home" className="py-6 px-4 sm:px-6 lg:px-8 bg-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* Main High Density Hero Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Soft Blue Circular Backdrop */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-50 rounded-full -mr-24 -mt-24 pointer-events-none z-0" />
            
            <div className="relative z-10">
              <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">
                Trusted Cleaning Professionals
              </span>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight mb-4 tracking-tight">
                Professional Cleaning.<br />
                <span className="text-blue-700">Reliable Service.</span>
              </h1>

              <p className="text-slate-600 max-w-xl text-sm sm:text-base leading-relaxed mb-6 font-normal">
                <strong className="text-slate-900 font-semibold">{COMPANY_INFO.name}</strong> delivers excellence in every corner. We specialize in comprehensive commercial, office, janitorial, and deep cleaning solutions tailored to Central Florida's facilities.
              </p>

              {/* High Density Checklist Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span className="font-semibold">Hospital-Grade EPA Disinfection</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span className="font-semibold">Custom 24/7 & Night Schedules</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span className="font-semibold">100% Satisfaction Guarantee</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span className="font-semibold">Eco-Friendly Non-Toxic Products</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  id="hero-book-btn"
                  href="#quote-estimator"
                  onClick={onOpenQuote}
                  className="bg-blue-700 hover:bg-blue-800 text-white px-6 sm:px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:shadow-xl transition-all inline-flex items-center gap-2"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  id="hero-call-btn"
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="border-2 border-slate-200 text-slate-700 hover:text-blue-800 px-5 sm:px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-blue-700" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>

                <a
                  id="hero-whatsapp-pill"
                  href={COMPANY_INFO.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Bottom Proof Strip */}
            <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <a
                id="hero-rating-link"
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-bold text-slate-800 hover:text-blue-700"
              >
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span>5.0 Star Rated on Google Maps</span>
              </a>

              <span className="flex items-center gap-1 text-green-700 font-semibold">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>$2M Liability Insured</span>
              </span>

              <span className="flex items-center gap-1 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>Orlando & Central Florida</span>
              </span>
            </div>

          </div>

          {/* Right Bento Hero Card */}
          <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-green-600" />
                  Facility Spotlight
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-800">
                  Verified Active
                </span>
              </div>

              {/* Photo Showcase */}
              <div className="relative rounded-xl overflow-hidden h-52 sm:h-60 bg-slate-900 group">
                <img
                  id="hero-spotlight-image"
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
                  alt="ACS Janitorial Services Inc. commercial cleaning team"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[11px] text-green-300 font-bold uppercase tracking-wider">High-Traffic Upkeep</p>
                  <p className="text-sm font-bold text-white leading-snug">Precision Commercial Cleaning</p>
                </div>
              </div>

              {/* Micro Stats */}
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <div className="text-lg font-black text-blue-800">100%</div>
                  <div className="text-[10px] uppercase font-bold text-slate-500">Eco-Friendly</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <div className="text-lg font-black text-green-700">24/7</div>
                  <div className="text-[10px] uppercase font-bold text-slate-500">Dispatch Ready</div>
                </div>
              </div>
            </div>

            {/* Quick Contact Action */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                id="hero-right-maps-btn"
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-blue-700" />
                <span>View Google Business Profile</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

