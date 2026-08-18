import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/cleaningData';
import { 
  Calculator, 
  Sparkles, 
  Building, 
  Calendar, 
  CheckCircle2, 
  Phone, 
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Send
} from 'lucide-react';

interface QuoteEstimatorProps {
  initialService?: string;
}

export const QuoteEstimator: React.FC<QuoteEstimatorProps> = ({ initialService }) => {
  const [facilityType, setFacilityType] = useState('office');
  const [sqFt, setSqFt] = useState(3000);
  const [frequency, setFrequency] = useState('weekly');
  const [serviceType, setServiceType] = useState(initialService || 'Janitorial Services');
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });

  // Calculate estimated ballpark price range
  const calculateEstimate = () => {
    let ratePerSqFt = 0.09;
    if (facilityType === 'medical') ratePerSqFt = 0.14;
    if (facilityType === 'industrial') ratePerSqFt = 0.11;
    if (facilityType === 'retail') ratePerSqFt = 0.10;
    if (serviceType === 'Deep Cleaning') ratePerSqFt *= 1.4;

    let multiplier = 1;
    if (frequency === 'daily') multiplier = 0.75;
    if (frequency === 'weekly') multiplier = 1.0;
    if (frequency === 'bi-weekly') multiplier = 1.15;
    if (frequency === 'one-time') multiplier = 1.35;

    const baseCost = Math.round(sqFt * ratePerSqFt * multiplier);
    const lowEst = Math.max(120, Math.round(baseCost * 0.85));
    const highEst = Math.max(160, Math.round(baseCost * 1.15));

    return { low: lowEst, high: highEst };
  };

  const estimate = calculateEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="quote-estimator" className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      
      {/* Header Banner */}
      <div className="bg-slate-900 p-5 sm:p-6 text-white border-b border-slate-800">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-green-400 mb-1">
          <Calculator className="w-3.5 h-3.5" />
          <span>Interactive Estimate Calculator</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white">
          Get an Instant Cleaning Estimate
        </h3>
        <p className="text-slate-300 text-xs mt-1">
          Adjust the parameters below for an immediate ballpark range, then request your exact proposal.
        </p>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        
        {/* Step 1: Select Facility Type */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
            1. Select Your Facility Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'office', label: 'Commercial Office', icon: '🏢' },
              { id: 'medical', label: 'Medical Facility', icon: '🏥' },
              { id: 'retail', label: 'Retail & Storefront', icon: '🛍️' },
              { id: 'industrial', label: 'Warehouse/Industrial', icon: '🏭' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                id={`facility-btn-${item.id}`}
                onClick={() => setFacilityType(item.id)}
                className={`p-2.5 rounded-xl border text-left flex flex-col items-center sm:items-start gap-1 transition-all ${
                  facilityType === item.id 
                    ? 'border-blue-600 bg-blue-50 text-blue-900 ring-1 ring-blue-500 font-bold' 
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-xs text-center sm:text-left leading-tight">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Select Service & Frequency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              2. Core Service Needed
            </label>
            <select
              id="quote-service-select"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
            >
              <option value="Janitorial Services">Janitorial Services (Daily / Scheduled)</option>
              <option value="Commercial Cleaning">Commercial Facility Cleaning</option>
              <option value="Office Cleaning">Office Workspace Cleaning</option>
              <option value="Deep Cleaning">Intensive Deep Cleaning Reset</option>
              <option value="Maintenance Cleaning">Scheduled Maintenance Cleaning</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              3. Desired Frequency
            </label>
            <select
              id="quote-frequency-select"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
            >
              <option value="daily">Daily Service (5-7 Days/week)</option>
              <option value="weekly">Weekly Service (1-3 Days/week)</option>
              <option value="bi-weekly">Bi-Weekly (Every 2 weeks)</option>
              <option value="one-time">One-Time Deep Cleaning Project</option>
            </select>
          </div>
        </div>

        {/* Step 3: Square Footage Slider */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
              4. Approximate Area Size
            </label>
            <span className="text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
              {sqFt.toLocaleString()} sq. ft.
            </span>
          </div>
          <input
            id="quote-sqft-slider"
            type="range"
            min="500"
            max="30000"
            step="500"
            value={sqFt}
            onChange={(e) => setSqFt(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-medium">
            <span>500 sq ft</span>
            <span>15,000 sq ft</span>
            <span>30,000+ sq ft</span>
          </div>
        </div>

        {/* Dynamic Ballpark Estimate Banner */}
        <div className="p-4 rounded-xl bg-slate-50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase text-green-800 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-green-600" />
              Estimated Ballpark Range
            </span>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              ${estimate.low} – ${estimate.high}{' '}
              <span className="text-xs font-normal text-slate-600">
                {frequency === 'one-time' ? '/ project' : '/ visit (est.)'}
              </span>
            </div>
            <p className="text-[10px] text-slate-500">
              *Exact rates finalized after our free on-site walkthrough audit.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              id="calc-whatsapp-btn"
              href={`${COMPANY_INFO.whatsAppUrl}?text=Hello%20ACS%20Janitorial,%20I%20would%20like%20a%20quote%20for%20${encodeURIComponent(serviceType)}%20for%20${sqFt}%20sq%20ft%20(${frequency}).`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-green-600 text-green-600" />
              <span>Confirm on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Step 4: Submission Form */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Lock in Your Official Free Quote & Schedule a Walkthrough
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Your Full Name *</label>
                <input
                  id="quote-input-name"
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Phone Number *</label>
                <input
                  id="quote-input-phone"
                  type="tel"
                  required
                  placeholder="(407) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  id="quote-input-email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Facility Location / City</label>
                <input
                  id="quote-input-notes"
                  type="text"
                  placeholder="Orlando / Central FL"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <button
              id="quote-submit-btn"
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-xs transition-all flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Free Quote Request</span>
            </button>
          </form>
        ) : (
          <div id="quote-success-banner" className="p-5 rounded-2xl bg-green-50 border border-green-200 text-center space-y-2.5 animate-in fade-in">
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-green-950">
              Thank You, {formData.name || 'Valued Client'}!
            </h4>
            <p className="text-xs text-green-800 max-w-md mx-auto">
              We received your request for <strong>{serviceType}</strong> ({sqFt} sq ft). Our operations manager will contact you at <strong>{formData.phone || 'your phone'}</strong> within 15 minutes during business hours.
            </p>
            <div className="pt-1 flex justify-center gap-2">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-bold hover:bg-blue-800"
              >
                <Phone className="w-3 h-3 text-white" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-3 py-1.5 rounded-lg bg-green-200 text-green-900 text-xs font-bold hover:bg-green-300"
              >
                Submit Another
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

