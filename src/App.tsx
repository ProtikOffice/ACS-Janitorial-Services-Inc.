import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { GoogleMapsSection } from './components/GoogleMapsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingMobileBar } from './components/FloatingMobileBar';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Janitorial Services');

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const quoteElement = document.getElementById('quote-estimator');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuote = () => {
    const quoteElement = document.getElementById('quote-estimator');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans selection:bg-blue-600 selection:text-white pb-14 lg:pb-0">
      {/* Sticky Top Navigation */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* About Us Section */}
        <About />

        {/* Services Section */}
        <Services onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Gallery Section */}
        <Gallery />

        {/* Google Maps & Location Section */}
        <GoogleMapsSection />

        {/* Contact & Free Quote Section */}
        <ContactSection selectedServiceForQuote={selectedService} />
      </main>

      {/* Professional Footer */}
      <Footer />

      {/* Mobile Floating Action Bar */}
      <FloatingMobileBar onOpenQuote={handleOpenQuote} />
    </div>
  );
}

