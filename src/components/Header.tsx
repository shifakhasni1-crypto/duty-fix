import { useState, useEffect } from 'react';
import { Phone, CheckCircle, Menu, X, Shield, Clock } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavigate, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Maintenance plans (AMC)', id: 'amc' },
    { label: 'Our Process', id: 'process' },
    { label: 'Book Now', id: 'booking-system' },
    { label: 'Track Order', id: 'tracker' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 py-2.5' 
        : 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-4'
    }`}>
      {/* Upper notification line */}
      <div className={`hidden lg:flex justify-between items-center text-[11px] text-slate-500 max-w-7xl mx-auto px-6 pb-2 transition-all ${
        isScrolled ? 'h-0 opacity-0 overflow-hidden pb-0' : 'h-auto opacity-100'
      }`}>
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <Shield className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            <span className="font-semibold text-slate-700">CR No: 128492/Qatar • ISO Certified</span>
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span className="font-semibold text-slate-700">Emergency Standby: 24 Hours / 7 Days</span>
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span>Licenced Techs in Doha, Lusail, West Bay & the Pearl</span>
          <span>•</span>
          <span className="text-emerald-600 font-semibold flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping mr-1"></span>
            <span>Online Dispatch Center Active</span>
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button 
            onClick={() => handleItemClick('home')} 
            className="flex flex-col items-start text-left focus:outline-none group cursor-pointer"
          >
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black font-display text-slate-900 tracking-tight group-hover:text-amber-600 transition-colors">
                DUTY<span className="text-amber-600 font-light">FIX</span>
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-sm bg-amber-600"></span>
            </div>
            <span className="text-[8px] uppercase tracking-[0.2em] text-slate-400 font-mono font-bold leading-none mt-0.5">
              Design &bull; Fit-Out &bull; Maintenance
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest rounded-sm transition-all duration-250 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-slate-900 border-b-2 border-slate-900 bg-slate-50'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Dispatch CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:+97444998833" 
              className="flex items-center space-x-2 text-slate-900 hover:text-amber-600 transition-colors text-right"
            >
              <div className="hidden xl:block">
                <span className="text-[10px] text-slate-400 block tracking-wider font-mono">24/7 QATAR DISPATCH</span>
                <span className="text-sm font-bold font-mono text-slate-900">+974 4499 8833</span>
              </div>
              <div className="p-2 bg-slate-100 hover:bg-slate-200 text-amber-600 rounded-full border border-slate-200 transition-all">
                <Phone className="w-4 h-4" />
              </div>
            </a>
            
            <button 
              onClick={() => handleItemClick('booking-system')}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-sm"
            >
              Book Service
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center space-x-3">
            <a 
              href="tel:+97444998833" 
              className="p-2 bg-slate-100 hover:bg-slate-200 text-amber-600 rounded-full border border-slate-200"
              aria-label="Call Emergency Support"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-250 rounded border border-slate-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-white z-40 flex flex-col justify-between border-t border-slate-200 animate-fadeIn overflow-y-auto">
          <div className="p-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left py-3 px-4 rounded-sm font-bold text-xs uppercase tracking-widest transition-colors flex justify-between items-center ${
                  activeSection === item.id
                    ? 'text-slate-900 bg-slate-50 border-l-4 border-slate-900'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/50'
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && <CheckCircle className="w-4 h-4 text-amber-600" />}
              </button>
            ))}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-3">
            <div className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
              📍 General & 24/7 Breakdown Crew Support in Qatar
            </div>
            <a
              href="tel:+97444998833"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm flex items-center justify-center space-x-2 transition-all shadow-sm"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>CALL EMERGENCY DISPATCH (+974 4499 8833)</span>
            </a>
            <button
              onClick={() => handleItemClick('booking-system')}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm flex items-center justify-center space-x-2 transition-all"
            >
              <span>BOOK APPOINTMENT ONLINE</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
