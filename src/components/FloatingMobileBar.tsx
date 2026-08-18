import React from 'react';
import { COMPANY_INFO } from '../data/cleaningData';
import { Phone, MessageSquare, Calculator } from 'lucide-react';

interface FloatingMobileBarProps {
  onOpenQuote?: () => void;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({ onOpenQuote }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xs border-t border-slate-800 p-2 shadow-lg">
      <div className="grid grid-cols-3 gap-1.5 max-w-md mx-auto">
        {/* Call button */}
        <a
          id="floating-mobile-call"
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-blue-700 active:bg-blue-800 text-white font-bold text-xs shadow-xs transition-colors"
        >
          <Phone className="w-4 h-4 mb-0.5" />
          <span>Call Now</span>
        </a>

        {/* WhatsApp button */}
        <a
          id="floating-mobile-whatsapp"
          href={COMPANY_INFO.whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-green-600 active:bg-green-700 text-white font-bold text-xs shadow-xs transition-colors"
        >
          <MessageSquare className="w-4 h-4 fill-white mb-0.5" />
          <span>WhatsApp</span>
        </a>

        {/* Free Quote */}
        <a
          id="floating-mobile-quote"
          href="#quote-estimator"
          onClick={onOpenQuote}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-800 active:bg-slate-700 text-green-400 font-bold text-xs border border-slate-700 transition-colors"
        >
          <Calculator className="w-4 h-4 mb-0.5 text-green-400" />
          <span>Get Quote</span>
        </a>
      </div>
    </div>
  );
};

