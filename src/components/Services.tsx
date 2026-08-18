import React, { useState } from 'react';
import { SERVICES_DATA, COMPANY_INFO } from '../data/cleaningData';
import { ServiceItem } from '../types';
import { 
  Building2, 
  Sparkles, 
  Briefcase, 
  ShieldCheck, 
  Wrench, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Phone, 
  MessageSquare,
  X,
  MapPin
} from 'lucide-react';

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Building2': return Building2;
    case 'Sparkles': return Sparkles;
    case 'Briefcase': return Briefcase;
    case 'ShieldCheck': return ShieldCheck;
    case 'Wrench': return Wrench;
    default: return Sparkles;
  }
};

interface ServicesProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleOpenModal = (service: ServiceItem) => {
    setSelectedService(service);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
  };

  return (
    <section id="services" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
            Comprehensive Cleaning Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Tailored Commercial & Janitorial Solutions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            From daily office maintenance to intensive industrial deep scrubs, our certified teams deliver uncompromised cleanliness and disinfection.
          </p>
        </div>

        {/* Services High Density Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = getServiceIcon(service.iconName);
            const isFeatured = index === 0;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`bg-white rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                  isFeatured 
                    ? 'border-blue-300 shadow-sm ring-1 ring-blue-200' 
                    : 'border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm'
                }`}
              >
                {/* Image & Header */}
                <div>
                  <div className="relative h-44 overflow-hidden bg-slate-900">
                    <img
                      src={service.image}
                      alt={`${service.title} by ACS Janitorial Services Inc.`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent" />
                    
                    {service.badge && (
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-blue-900 shadow-xs border border-slate-200">
                        {service.badge}
                      </div>
                    )}

                    <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center gap-2.5 text-white">
                      <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-xs shrink-0">
                        <IconComponent className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-base font-extrabold text-white leading-tight">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 space-y-3">
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {service.shortDesc}
                    </p>

                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-700">
                      <span className="font-bold text-slate-900">Ideal for: </span>
                      {service.idealFor}
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {service.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    id={`service-learn-more-${service.id}`}
                    type="button"
                    onClick={() => handleOpenModal(service)}
                    className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 py-1"
                  >
                    <span>Full Scope</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <a
                    id={`service-quote-btn-${service.id}`}
                    href="#quote-estimator"
                    onClick={() => onSelectServiceForQuote && onSelectServiceForQuote(service.title)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 transition-colors shadow-xs"
                  >
                    Get Quote
                  </a>
                </div>

              </div>
            );
          })}

          {/* Custom Commercial Cleaning Card */}
          <div className="bg-white rounded-2xl border border-blue-200 shadow-xs p-5 text-slate-800 flex flex-col justify-between md:col-span-2 lg:col-span-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-blue-50 rounded-full -mr-12 -mt-12 pointer-events-none" />
            
            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-green-700">Customized Service</span>
              </div>
              
              <h3 className="text-lg font-black text-slate-900">
                Custom Commercial Facility Plan
              </h3>
              
              <p className="text-xs text-slate-600 leading-relaxed">
                Need tailored frequency or multi-site janitorial coverage? We design specialized scopes for hospitals, schools, and offices.
              </p>
              
              <div className="space-y-1.5 text-xs text-slate-700 pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  <span>Free on-site facility walkthrough</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  <span>Itemized customized rate sheet</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  <span>Dedicated quality account manager</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 mt-3 border-t border-slate-100 space-y-2">
              <a
                id="custom-plan-call-btn"
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 transition-colors shadow-xs"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                id="custom-plan-whatsapp-btn"
                href={COMPANY_INFO.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-green-600 text-green-600" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div 
            id="service-detail-modal"
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
          >
            {/* Modal Header Image */}
            <div className="relative h-44 bg-slate-900">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />
              
              <button
                id="modal-close-btn"
                type="button"
                onClick={handleCloseModal}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-3 left-5 right-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-400">ACS Janitorial Services Inc.</span>
                <h3 className="text-xl font-extrabold text-white">{selectedService.title}</h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Overview</h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedService.fullDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Included Scope & Specifications</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-blue-900">Recommended Frequency</p>
                  <p className="text-[11px] text-blue-700">Daily, 3x Weekly, Weekly or Bi-weekly schedules</p>
                </div>
                <div className="text-[10px] font-bold px-2 py-1 rounded bg-blue-700 text-white">
                  Flexible Terms
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
                <a
                  id="modal-quote-action"
                  href="#quote-estimator"
                  onClick={() => {
                    handleCloseModal();
                    if (onSelectServiceForQuote) onSelectServiceForQuote(selectedService.title);
                  }}
                  className="w-full sm:flex-1 py-2.5 px-4 rounded-xl text-center font-bold text-xs text-white bg-blue-700 hover:bg-blue-800 shadow-xs"
                >
                  Request Quote for {selectedService.title}
                </a>

                <a
                  id="modal-phone-action"
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="w-full sm:w-auto py-2.5 px-4 rounded-xl font-bold text-xs text-slate-800 bg-slate-100 hover:bg-slate-200 flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-700" />
                  <span>Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

