import React from 'react';
import { COMPANY_INFO } from '../data/cleaningData';
import { 
  MapPin, 
  ExternalLink, 
  Navigation, 
  Clock, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  Star, 
  Sparkles, 
  CheckCircle 
} from 'lucide-react';

export const GoogleMapsSection: React.FC = () => {
  const serviceAreas = [
    'Orlando & Downtown',
    'Winter Park & Maitland',
    'Kissimmee & Osceola',
    'Lake Mary & Heathrow',
    'Altamonte Springs',
    'Sanford & Seminole',
    'Clermont & Lake County',
    'Central Florida Corridor'
  ];

  return (
    <section id="location" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
            Service Area & Google Location
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Find Us on Google Maps
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Proudly providing top-tier commercial, office, and janitorial services throughout Central Florida and surrounding business districts.
          </p>
        </div>

        {/* Location & Interactive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* Left Column: Business Location & Action Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-slate-200 flex flex-col justify-between space-y-4">
            <div>
              {/* Profile Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <a
                  id="maps-section-logo-link"
                  href={COMPANY_INFO.logoMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-blue-700 flex items-center justify-center text-white shadow-xs shrink-0"
                  title="View ACS Janitorial Services Inc. on Google Maps"
                >
                  <Sparkles className="w-5 h-5 text-white" />
                </a>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                    {COMPANY_INFO.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5 text-xs text-amber-500 font-semibold">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-slate-600 text-[11px]">5.0 Star Rated Service</span>
                  </div>
                </div>
              </div>

              {/* Quick Details List */}
              <div className="mt-4 space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">Location & Service Hub:</strong>
                    <span>{COMPANY_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">Business Hours:</strong>
                    <span>{COMPANY_INFO.workingHours}</span>
                    <span className="block text-[11px] font-bold text-green-700 mt-0.5">
                      ✓ {COMPANY_INFO.emergencyAvailable}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">Direct Phone:</strong>
                    <a 
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="text-blue-700 hover:text-blue-900 font-bold"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Service Areas Tag Cloud */}
              <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Key Coverage Areas
                </p>
                <div className="flex flex-wrap gap-1">
                  {serviceAreas.map((area, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Google Maps Buttons */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <a
                id="google-maps-main-btn"
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-blue-700 hover:bg-blue-800 shadow-xs transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  id="maps-call-btn"
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
                >
                  <Phone className="w-3 h-3 text-blue-700" />
                  <span>Call Now</span>
                </a>

                <a
                  id="maps-whatsapp-btn"
                  href={COMPANY_INFO.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 transition-colors"
                >
                  <MessageSquare className="w-3 h-3 fill-green-600 text-green-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Map Representation & Route Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl overflow-hidden shadow-xs border border-slate-200 flex flex-col">
            
            {/* Visual Simulated Map Window */}
            <div className="relative flex-1 min-h-[300px] bg-slate-900 flex items-center justify-center overflow-hidden group">
              <div 
                className="absolute inset-0 opacity-30" 
                style={{
                  backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px), radial-gradient(#10b981 1px, #0f172a 1px)`,
                  backgroundSize: '20px 20px',
                  backgroundPosition: '0 0, 10px 10px'
                }}
              />

              {/* Central Map Marker Pin */}
              <div className="relative z-10 flex flex-col items-center">
                <a
                  id="map-pin-action-link"
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-blue-600 text-white shadow-xl hover:scale-105 transition-transform flex items-center justify-center cursor-pointer border-2 border-white"
                  title="Click to open Google Maps"
                >
                  <MapPin className="w-6 h-6 text-white" />
                </a>
                
                <div className="mt-2.5 px-3.5 py-1.5 rounded-xl bg-slate-900/95 border border-slate-700 text-center shadow-lg">
                  <p className="text-xs font-bold text-white">ACS Janitorial Services Inc.</p>
                  <p className="text-[10px] text-green-400 font-semibold">Central Florida Operations Hub</p>
                </div>
              </div>

              {/* Floating Google Link Button on Map Corner */}
              <a
                id="map-corner-link"
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-lg bg-white text-slate-900 text-xs font-bold shadow-xs hover:bg-slate-100 flex items-center gap-1 border border-slate-200"
              >
                <span>View Full Map</span>
                <ExternalLink className="w-3 h-3 text-blue-700" />
              </a>

              {/* Bottom Notice */}
              <div className="absolute bottom-2.5 left-3 text-[10px] text-slate-300 bg-slate-900/80 px-2 py-0.5 rounded-md">
                <span>📍 Dispatching mobile cleaning crews 24/7 across Central FL</span>
              </div>
            </div>

            {/* Bottom Guarantee Banner */}
            <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                <span className="font-semibold text-slate-800">Prompt On-Site Walkthroughs within 24 Hours</span>
              </div>
              <a 
                id="maps-footer-company-link"
                href={COMPANY_INFO.logoMapsUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-700 hover:text-blue-900 font-bold flex items-center gap-1 text-[11px]"
              >
                <span>Verified Business Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
