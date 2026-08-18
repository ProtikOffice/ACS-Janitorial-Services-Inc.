import React, { useState } from 'react';
import { COMPANY_INFO, FAQS } from '../data/cleaningData';
import { QuoteEstimator } from './QuoteEstimator';
import { 
  Phone, 
  MessageSquare, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  HelpCircle, 
  ChevronDown, 
  ShieldCheck, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface ContactSectionProps {
  selectedServiceForQuote?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedServiceForQuote }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <section id="contact" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
            Fast Response & Free Consultations
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Contact Us & Request a Free Quote
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Ready to experience reliable, hospital-grade commercial cleaning? Reach out directly by phone, WhatsApp, or request an itemized estimate.
          </p>
        </div>

        {/* High Density Call Now & WhatsApp Action Strip */}
        <div className="mb-6 bg-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-xs border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-1.5 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 border border-green-500/30 text-green-400 text-[10px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-green-400" />
                <span>Instant Direct Support</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Speak With a Cleaning Specialist Right Now
              </h3>
              <p className="text-xs text-slate-300">
                Whether you need immediate emergency janitorial dispatch or want to discuss a customized weekly cleaning schedule, we're ready to assist you.
              </p>
            </div>

            {/* Quick Action Buttons on Banner */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-2.5 justify-center">
              {/* Call Now */}
              <a
                id="contact-banner-call-btn"
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-blue-700 hover:bg-blue-800 shadow-xs transition-all"
                title="Call ACS Janitorial Services Inc."
              >
                <Phone className="w-4 h-4 text-white" />
                <div className="text-left">
                  <div className="text-[9px] uppercase font-semibold text-blue-200">Call Direct</div>
                  <div>{COMPANY_INFO.phoneDisplay}</div>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                id="contact-banner-whatsapp-btn"
                href={COMPANY_INFO.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-green-600 hover:bg-green-700 shadow-xs transition-all"
                title="Start WhatsApp Chat"
              >
                <MessageSquare className="w-4 h-4 fill-white text-white" />
                <div className="text-left">
                  <div className="text-[9px] uppercase font-semibold text-green-200">Live Chat</div>
                  <div>WhatsApp Chat</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Main Grid: Left Calculator + Right Contact Info & FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          
          {/* Left Column: Interactive Instant Estimator Component */}
          <div className="lg:col-span-7">
            <QuoteEstimator initialService={selectedServiceForQuote} />
          </div>

          {/* Right Column: Contact Details Card & FAQ Accordion */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Contact Details Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-black text-slate-900 pb-2.5 border-b border-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>Company Contact Information</span>
              </h3>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Phone Hotline</span>
                    <a 
                      id="contact-info-phone"
                      href={`tel:${COMPANY_INFO.phoneRaw}`} 
                      className="font-bold text-slate-900 hover:text-blue-700 text-sm"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-green-100 text-green-700 flex items-center justify-center shrink-0 mt-0.5">
                    <MessageSquare className="w-3.5 h-3.5 fill-green-600 text-green-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">WhatsApp Messenger</span>
                    <a 
                      id="contact-info-whatsapp"
                      href={COMPANY_INFO.whatsAppUrl} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-green-700 hover:text-green-800 text-xs flex items-center gap-1"
                    >
                      <span>+1 407-496-3884</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Service Headquarters</span>
                    <p className="font-bold text-slate-900">{COMPANY_INFO.address}</p>
                    <a
                      id="contact-info-maps"
                      href={COMPANY_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-blue-700 hover:underline font-bold mt-0.5 inline-block"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-slate-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Operating Hours</span>
                    <p className="font-bold text-slate-900">{COMPANY_INFO.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Assurance Badges */}
            <div className="p-4 rounded-2xl bg-green-50 border border-green-200 text-xs text-green-950 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-xs text-green-950">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Our 3-Point Service Commitment</span>
              </div>
              <p className="text-[11px]">✓ <strong>100% Satisfaction Guarantee:</strong> Re-cleaning within 24 hours free.</p>
              <p className="text-[11px]">✓ <strong>Fast Turnaround:</strong> On-site estimates scheduled within 1 business day.</p>
              <p className="text-[11px]">✓ <strong>OSHA & EPA Compliance:</strong> Hospital-grade, eco-friendly sanitization.</p>
            </div>

            {/* FAQ Accordion */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 mb-1">
                <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                <span>Frequently Asked Questions</span>
              </h3>

              {FAQS.map((faq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-2.5 text-left text-xs font-bold text-slate-800 bg-slate-50 hover:bg-slate-100 flex items-center justify-between transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${activeFaq === idx ? 'rotate-180 text-blue-700' : ''}`} />
                  </button>
                  {activeFaq === idx && (
                    <div className="p-2.5 text-xs text-slate-600 bg-white border-t border-slate-100 leading-relaxed animate-in fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

