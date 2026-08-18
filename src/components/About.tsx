import React from 'react';
import { COMPANY_INFO } from '../data/cleaningData';
import { 
  Building2, 
  ShieldCheck, 
  Leaf, 
  MapPin, 
  Phone, 
  MessageSquare, 
  ExternalLink,
  Award,
  Users,
  Clock,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: Users,
      title: 'Vetted & Trained Staff',
      desc: '100% background-checked, insured, and OSHA-compliant cleaning specialists.'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly Chemistry',
      desc: 'EPA-approved, biodegradable disinfectants safe for people and facilities.'
    },
    {
      icon: Clock,
      title: '24/7 Custom Scheduling',
      desc: 'Daytime, evening, overnight, or weekend shifts that work around your business.'
    },
    {
      icon: ShieldCheck,
      title: 'Rigorous Quality Audits',
      desc: 'Multi-point inspection checklists supervised on every single job.'
    }
  ];

  return (
    <section id="about" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
            About Our Company
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Setting the Benchmark in Commercial & Janitorial Care
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Welcome to <strong className="text-slate-900 font-semibold">{COMPANY_INFO.name}</strong>. We provide dependable, medical-grade commercial sanitization and full-scope janitorial management throughout Central Florida.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* Left Column: Image Card & Google Maps Verification */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden shadow-xs border border-slate-200 group h-64 sm:h-72">
                <img
                  src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80"
                  alt="ACS Janitorial Services Inc. commercial team at work"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-600 text-white inline-block mb-1 uppercase tracking-wider">
                    Licensed, Bonded & Insured
                  </span>
                  <h3 className="text-base font-bold">ACS Janitorial Services Inc.</h3>
                  <p className="text-xs text-slate-200">Serving Central Florida's corporate, healthcare, industrial, and retail facilities.</p>
                </div>
              </div>

              {/* Verified Google Profile Badge / Logo Card */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <a
                    id="about-logo-link"
                    href={COMPANY_INFO.logoMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-lg shrink-0 shadow-xs hover:bg-blue-700 transition-colors"
                    title="View ACS Janitorial Services Inc. on Google Maps"
                  >
                    A
                  </a>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 leading-tight">
                      ACS Janitorial Services Inc.
                      <Award className="w-3.5 h-3.5 text-blue-700" />
                    </h4>
                    <p className="text-xs text-slate-500 font-medium">Verified Commercial Cleaning Provider</p>
                  </div>
                </div>

                <a
                  id="about-google-maps-btn"
                  href={COMPANY_INFO.logoMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-2 rounded-lg transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-blue-700" />
                  <span>Google Listing</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span className="flex items-center gap-1 text-green-700">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                Zero-Incident OSHA Protocol
              </span>
              <span>Central Florida Base</span>
            </div>
          </div>

          {/* Right Column: Mission, Pillars & High-Density Action */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-blue-700 font-bold uppercase tracking-wider text-xs">Our Commitment</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1 mb-3">
                Your Trusted Janitorial Partner in Central Florida
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                At <strong>ACS Janitorial Services Inc.</strong>, we understand that a clean, sanitized facility is essential for employee health, client confidence, and operational success. Whether you manage a boutique corporate office, medical suites, a retail storefront, or a distribution warehouse, we deliver thorough, reliable cleaning with zero disruption.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our approach blends hospital-grade disinfection, EPA-registered eco-friendly chemistry, advanced floor care machinery, and background-verified cleaning crews.
              </p>
            </div>

            {/* 4 Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-blue-300 transition-all">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 rounded-md bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Quick High Density Action Banner */}
            <div className="p-3.5 rounded-xl bg-blue-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold text-green-400 uppercase tracking-wider">Ready for a Cleaner Workplace?</p>
                <p className="text-xs font-bold text-slate-100">Contact our Central Florida team today</p>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  id="about-call-cta"
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 transition-colors shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-700" />
                  <span>Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  id="about-whatsapp-cta"
                  href={COMPANY_INFO.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-white bg-green-600 hover:bg-green-700 transition-colors shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

