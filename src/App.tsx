/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import ServicesShowcase from './components/ServicesShowcase';
import AMCShowcase from './components/AMCShowcase';
import WorkProcess from './components/WorkProcess';
import BookingSystem from './components/BookingSystem';
import BookingTracker from './components/BookingTracker';
import EmergencySection from './components/EmergencySection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { Booking } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Interactive connection state from services/AMC clicks to pre-fill the BookingSystem Form
  const [preSelectedType, setPreSelectedType] = useState<'design' | 'maintenance' | 'amc' | null>(null);
  const [preSelectedService, setPreSelectedService] = useState<string | null>(null);

  // Latest booking reference registered to track immediately
  const [lastCreatedBookingId, setLastCreatedBookingId] = useState<string | null>(null);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Pre-fill trigger from ServicesShowcase
  const handleSelectService = (serviceName: string, category: 'design' | 'maintenance') => {
    setPreSelectedType(category);
    setPreSelectedService(serviceName);
    
    // Smooth scroll to the Booking System
    setTimeout(() => {
      handleNavigate('booking-system');
    }, 100);
  };

  // Pre-fill trigger from AMC plans selection
  const handleSelectPlan = (planName: string) => {
    setPreSelectedType('amc');
    setPreSelectedService(planName);

    // Smooth scroll to the Booking System
    setTimeout(() => {
      handleNavigate('booking-system');
    }, 100);
  };

  // Pre-fill trigger from Hero CTAs
  const handleHeroCTA = (type: 'design' | 'maintenance' | 'amc') => {
    setPreSelectedType(type);
    setPreSelectedService(null);
    handleNavigate('booking-system');
  };

  // When booking is successfully created, notify tracker to select it
  const handleBookingCreated = (newBk: Booking) => {
    setLastCreatedBookingId(newBk.id);
    
    // Scroll to tracker tab to see status
    setTimeout(() => {
      handleNavigate('tracker');
    }, 100);
  };

  const handleClearPreSelections = () => {
    setPreSelectedType(null);
    setPreSelectedService(null);
  };

  // Section detector window scrolls
  useEffect(() => {
    const handleScrollDetect = () => {
      const sections = ['home', 'about', 'services', 'amc', 'process', 'booking-system', 'tracker', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollDetect);
    return () => window.removeEventListener('scroll', handleScrollDetect);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 selection:bg-brand-gold/20 selection:text-slate-900">
      
      {/* Premium Header */}
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Content Sections */}
      <main>
        
        {/* Hero Section */}
        <Hero onNavigateForm={handleHeroCTA} />

        {/* About Us Description */}
        <AboutUs />

        {/* Interactive Services Catalog */}
        <ServicesShowcase onSelectService={handleSelectService} />

        {/* Maintenance Contracts (AMC) Pricing grid */}
        <AMCShowcase onSelectPlan={handleSelectPlan} />

        {/* Methodical Work Process */}
        <WorkProcess />

        {/* Interactive Dynamic Booking Wizard */}
        <BookingSystem 
          preSelectedType={preSelectedType}
          preSelectedService={preSelectedService}
          onBookingCreated={handleBookingCreated}
          onClearPreSelections={handleClearPreSelections}
        />

        {/* Real-time Order Tracker Dashboard */}
        <BookingTracker lastCreatedBookingId={lastCreatedBookingId} />

        {/* Emergency Breakdown Support Dispatch Bar */}
        <EmergencySection />

        {/* Quote Request Contact Form */}
        <ContactForm />

      </main>

      {/* Modern Footer */}
      <Footer onNavigateSection={handleNavigate} />

    </div>
  );
}

