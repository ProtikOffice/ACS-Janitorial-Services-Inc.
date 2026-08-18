import React from 'react';
import { COMPANY_INFO, SERVICES_DATA } from '../data/cleaningData';
import { 
  Sparkles, 
  Phone, 
  MessageSquare, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  ExternalLink,
  Award,
  ArrowUp
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      
      {/* Top CTA Strip */}
      <div className="border-b border-slate-800 bg-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-white font-bold text-xs">
                Accepting New Commercial Cleaning Accounts in Central Florida
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                id="footer-strip-call"
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 transition-colors"
              >
                <Phone className="w-3 h-3 text-white" />
                <span>{COMPANY_INFO.phone}</span>
              </a>

              <a
                id="footer-strip-whatsapp"
                href={COMPANY_INFO.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-green-600 hover:bg-green-700 transition-colors"
              >
                <MessageSquare className="w-3 h-3 fill-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* Column 1: Brand & Logo Link to Google Maps */}
          <div className="lg:col-span-4 space-y-3">
            <a
              id="footer-brand-link"
              href={COMPANY_INFO.logoMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 group"
              title="View ACS Janitorial Services Inc. on Google Maps"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center text-white shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-white block leading-tight tracking-tight">
                  ACS Janitorial Services Inc.
                </span>
                <span className="text-[10px] font-semibold text-green-400">
                  “Professional Cleaning. Reliable Service.”
                </span>
              </div>
            </a>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Providing premier commercial cleaning, janitorial upkeep, office sanitization, and deep disinfection services across Central Florida.
            </p>

            <div className="pt-1 flex items-center gap-2 text-[11px] text-slate-400">
              <span className="flex items-center gap-1 text-green-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Licensed & Insured
              </span>
              <span>•</span>
              <span className="text-blue-400 font-semibold">
                Central FL
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Cleaning Services</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Project Gallery</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">Service Area</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Get Free Quote</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Our Services
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-white transition-colors flex items-center gap-1">
                    <span className="text-blue-400">›</span>
                    <span>{srv.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="lg:col-span-3 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact & Support
            </h4>
            <div className="space-y-2 text-[11px] text-slate-400">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-white hover:text-blue-300 font-bold">
                  {COMPANY_INFO.phone}
                </a>
              </p>

              <p className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 fill-green-500 text-green-500 shrink-0" />
                <a 
                  href={COMPANY_INFO.whatsAppUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-green-400 hover:underline font-bold"
                >
                  WhatsApp: +1 407-496-3884
                </a>
              </p>

              <p className="flex items-start gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.workingHours}</span>
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                id="footer-scroll-top"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2.5 py-1 rounded-md transition-colors"
              >
                <ArrowUp className="w-3 h-3" />
                <span>Back to top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-400">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          
          <div className="flex items-center gap-3">
            <a 
              href={COMPANY_INFO.googleMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Maps Profile
            </a>
            <span>•</span>
            <a 
              href={COMPANY_INFO.logoMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-green-400 transition-colors"
            >
              Verified Listing
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
