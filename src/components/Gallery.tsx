import React, { useState } from 'react';
import { GALLERY_ITEMS, COMPANY_INFO } from '../data/cleaningData';
import { 
  Images, 
  ExternalLink, 
  MapPin, 
  Sparkles, 
  CheckCircle, 
  ZoomIn, 
  X,
  Layers
} from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderMove = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="gallery" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-green-400 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
            Real Results & Google Verified Portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Our Work in Action
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Explore verified project photos from our recent commercial cleaning and janitorial assignments in Central Florida. Click any project to view on Google Maps.
          </p>
        </div>

        {/* 3 Supplied Gallery Cards - High Density Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              id={`gallery-card-${item.id}`}
              className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700/80 shadow-xs flex flex-col justify-between group hover:border-blue-400 transition-all"
            >
              {/* Image with overlay */}
              <div className="relative h-48 overflow-hidden bg-slate-950">
                <img
                  src={item.imageUrl}
                  alt={`${item.title} - ACS Janitorial Services Inc.`}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-slate-900/90 border border-slate-700 text-[10px] font-bold text-green-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-green-400" />
                  <span>Project #{index + 1}</span>
                </div>

                {/* Quick Zoom Trigger */}
                <button
                  type="button"
                  onClick={() => setActiveImageModal(item.imageUrl)}
                  className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-slate-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600"
                  aria-label="Preview full image"
                  title="Expand image"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-2.5 left-3 right-3">
                  <span className="text-[10px] font-bold text-blue-300 uppercase tracking-wider block">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-extrabold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                {/* Direct Google Maps Action Link */}
                <div className="pt-2.5 border-t border-slate-700/80 flex items-center justify-between">
                  <span className="text-[11px] text-green-400 flex items-center gap-1 font-semibold">
                    <CheckCircle className="w-3 h-3" />
                    <span>Verified Project</span>
                  </span>

                  <a
                    id={`gallery-maps-link-${index + 1}`}
                    href={item.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 transition-colors shadow-xs"
                    title={`Open Google Maps location for Project ${index + 1}`}
                  >
                    <MapPin className="w-3 h-3 text-white" />
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Interactive Before & After Cleaning Showcase */}
        <div className="mt-8 bg-slate-800 rounded-2xl border border-slate-700/80 p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900 border border-blue-500/30 text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                <Layers className="w-3 h-3" />
                <span>Deep Clean Transformation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Visible Differences You Can See & Smell
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Slide back and forth to inspect our deep floor scrubbing and commercial sanitization results. We remove built-up grime, polish high-traffic walkways, and leave zero residue.
              </p>
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span>High-speed commercial floor burnishing</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span>Tile & grout power extraction</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span>Hospital-grade contact surface disinfection</span>
                </div>
              </div>
            </div>

            {/* Interactive Image Splitter Slider */}
            <div className="lg:col-span-7">
              <div className="relative rounded-xl overflow-hidden shadow-md border border-slate-700 select-none h-60 sm:h-72">
                
                {/* "After" Clean Background */}
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80"
                  alt="After ACS Professional Cleaning"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded-md bg-green-600 text-white text-[10px] font-extrabold shadow-xs">
                  AFTER: ACS Cleaned
                </span>

                {/* "Before" Image clipped by slider position */}
                <div 
                  className="absolute inset-0 overflow-hidden" 
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1000&q=80"
                    alt="Before cleaning"
                    className="absolute inset-0 w-full h-full object-cover filter contrast-125 brightness-75 grayscale-30"
                    style={{ width: '100%', maxWidth: 'none' }}
                  />
                  <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-200 text-[10px] font-extrabold shadow-xs border border-slate-700">
                    BEFORE: Unserviced
                  </span>
                </div>

                {/* Divider Line */}
                <div 
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg cursor-ew-resize pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black shadow-md border-2 border-white">
                    ↔
                  </div>
                </div>

                {/* Range Input controller */}
                <input
                  id="before-after-range-slider"
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={handleSliderMove}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  aria-label="Before and after comparison slider"
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span>◀ Drag slider left & right to compare</span>
                <span className="font-bold text-blue-400">{sliderPosition}% Split</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImageModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setActiveImageModal(null)}
        >
          <div className="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setActiveImageModal(null)}
              className="absolute -top-10 right-0 text-white hover:text-blue-400 p-1 text-xs font-bold flex items-center gap-1"
            >
              <X className="w-5 h-5" />
              <span>Close</span>
            </button>
            <img
              src={activeImageModal}
              alt="Expanded project view"
              className="rounded-xl max-h-[80vh] w-auto object-contain border border-slate-700 shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

