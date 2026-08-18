import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/cleaningData';
import { 
  Phone, 
  MessageSquare, 
  Sparkles, 
  Menu, 
  X, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface NavbarProps {
  onOpenQuote?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
      
      const sections = ['home', 'about', 'services', 'why-us', 'gallery', 'location', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Why Choose Us', href: '#why-us', id: 'why-us' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Location', href: '#location', id: 'location' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shrink-0 transition-all duration-200">
      {/* High Density Top Info Strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs font-semibold">
            <span className="flex items-center gap-1 text-green-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Licensed, Bonded & Insured</span>
            </span>
            <span className="hidden sm:flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Central Florida & Surrounding Areas</span>
            </span>
            <span className="hidden md:flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>24/7 Commercial Support</span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold ml-auto">
            <a
              id="top-nav-phone"
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 text-white hover:text-blue-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-green-400" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <span className="text-slate-600 hidden xs:inline">|</span>
            <a
              id="top-nav-whatsapp"
              href={COMPANY_INFO.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xs:flex items-center gap-1 text-green-400 hover:text-green-300 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-green-400 text-green-400" />
              <span>WhatsApp Quick Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main High Density Navbar */}
      <nav 
        className={`w-full bg-white border-b border-slate-200 shadow-sm transition-all duration-200 ${
          isScrolled ? 'py-2.5' : 'py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          
          {/* Logo & Brand matching High Density Design */}
          <a 
            id="nav-logo-brand"
            href={COMPANY_INFO.logoMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 group focus:outline-none"
            title="View ACS Janitorial Services Inc. on Google Maps"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-xs group-hover:bg-blue-700 transition-colors shrink-0">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-blue-900 group-hover:text-blue-700 transition-colors leading-none">
                ACS JANITORIAL <span className="text-green-600 text-xs sm:text-sm font-bold align-top">SERVICES INC.</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-500 tracking-wider uppercase flex items-center gap-1 mt-0.5">
                Commercial & Facility Cleaning
                <ExternalLink className="w-2.5 h-2.5 text-slate-400 group-hover:text-blue-600 inline" />
              </span>
            </div>
          </a>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-sm font-medium text-slate-600">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`py-1 transition-all ${
                    isActive 
                      ? 'text-blue-600 border-b-2 border-blue-600 font-bold' 
                      : 'hover:text-blue-600 font-medium'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="hidden sm:flex items-center space-x-3">
            <a 
              id="nav-phone-link"
              href={`tel:${COMPANY_INFO.phoneRaw}`} 
              className="text-sm font-bold text-blue-800 hover:text-blue-900 transition-colors"
            >
              {COMPANY_INFO.phone}
            </a>

            <a
              id="nav-whatsapp-btn"
              href={COMPANY_INFO.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs hover:shadow transition-all flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp Us</span>
            </a>

            <a
              id="nav-quote-btn"
              href="#quote-estimator"
              onClick={onOpenQuote}
              className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs hover:shadow transition-all"
            >
              Get Free Quote
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-blue-600 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col space-y-1 pb-4 border-b border-slate-100">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  id={`mobile-nav-link-${link.id}`}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
              ))}
            </div>

            <div className="pt-3 grid grid-cols-2 gap-2">
              <a
                id="mobile-drawer-call"
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-xs"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>

              <a
                id="mobile-drawer-whatsapp"
                href={COMPANY_INFO.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-green-600 hover:bg-green-700 shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-white" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-2.5">
              <a
                id="mobile-drawer-quote"
                href="#quote-estimator"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (onOpenQuote) onOpenQuote();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800"
              >
                <span>Book a Consultation / Free Quote</span>
                <ChevronRight className="w-4 h-4 text-green-400" />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

