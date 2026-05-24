import { useState, useEffect } from 'react';
import { Sparkles, HardHat, ShieldCheck, ArrowRight, Phone, MessageSquare } from 'lucide-react';

interface HeroProps {
  onNavigateForm: (type: 'design' | 'maintenance' | 'amc') => void;
}

const BACKGROUNDS = [
  {
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600',
    title: 'Exquisite Residential Interiors',
    accent: 'Villa & Apartment Luxury Designs'
  },
  {
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600',
    title: 'Precision Commercial Fit-Outs',
    accent: 'Corporate Offices & Retail Environments'
  },
  {
    url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1600',
    title: 'Certified Property Maintenance',
    accent: 'Comprehensive HVAC, Plumbing & Power Repairs'
  }
];

export default function Hero({ onNavigateForm }: HeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % BACKGROUNDS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-slate-50 overflow-hidden pt-20">
      {/* Background slide transitions */}
      {BACKGROUNDS.map((bg, idx) => (
        <div
          key={idx}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(248, 250, 252, 0.98) 35%, rgba(248, 250, 252, 0.85) 70%, rgba(248, 250, 252, 0.95) 100%), url(${bg.url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: idx === index ? 1 : 0,
            zIndex: idx === index ? 1 : 0
          }}
          referrerPolicy="no-referrer"
        />
      ))}

      {/* Subtle modern accent geometric lines */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl z-10" />

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="col-span-1 lg:col-span-8 space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200 rounded-sm text-xs text-slate-800">
            <span className="flex h-2 w-2 rounded-full bg-amber-600 animate-pulse" />
            <span className="font-mono tracking-widest uppercase text-[9px] text-slate-900 font-bold">Qatar's Premier Prime Contractor</span>
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <span className="text-amber-800 text-xs font-bold uppercase tracking-[0.25em] mb-2 block">Doha, Qatar — Since 2015</span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-light leading-[1.05] tracking-tight text-slate-900">
              Design. <br />Build. <br />
              <span className="font-semibold text-slate-950">
                Maintain.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-500 font-light max-w-2xl leading-relaxed">
              Complete Interior Design, Fit-Out, and Premium Maintenance Services for Qatar's finest residential and commercial properties. We deliver exceptional care under a single, trusted management team.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigateForm('design')}
              className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold uppercase tracking-widest text-xs rounded-sm transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigateForm('maintenance')}
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 font-bold uppercase tracking-widest text-xs rounded-sm border border-slate-350 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
            >
              <HardHat className="w-4 h-4 text-amber-600 mr-1" />
              <span>Request Maintenance</span>
            </button>
          </div>

          {/* Highlight badges */}
          <div className="pt-8 grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-slate-200 max-w-2xl">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-sm bg-white border border-slate-200 text-amber-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold leading-none text-sm">3D Visions</span>
                <span className="text-[11px] text-slate-500">Photorealistic planning</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-sm bg-white border border-slate-200 text-amber-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold leading-none text-sm">Turnkey Fit-Outs</span>
                <span className="text-[11px] text-slate-500">Commercial & residential</span>
              </div>
            </div>

            <div className="col-span-2 md:col-span-1 flex items-center space-x-3">
              <div className="p-2.5 rounded-sm bg-white border border-slate-200 text-amber-600">
                <div className="relative">
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
                  <Phone className="w-5 h-5" />
                </div>
              </div>
              <div>
                <span className="block text-slate-900 font-bold leading-none text-sm">24/7 Support</span>
                <span className="text-[11px] text-slate-500">Instant on-site technicians</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Status Board Card */}
        <div className="col-span-1 lg:col-span-4 bg-white/95 backdrop-blur p-6 rounded-sm border border-slate-250 shadow-xl relative overflow-hidden flex flex-col justify-between h-full min-h-[350px]">
          {/* Subtle diagonal line pattern */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-600/5 to-transparent rounded-bl-full pointer-events-none" />

          <div className="space-y-5">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">LIVE ACTIVITY</span>
              <span className="px-2 py-0.5 rounded-sm bg-emerald-50 text-emerald-700 border border-emerald-200 text-[9px] font-mono font-bold">
                ONLINE
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-slate-400 block font-mono font-semibold uppercase tracking-wider">Active Dispatches</span>
                <span className="text-3xl font-light text-slate-900 font-mono flex items-baseline space-x-1.5 mt-1">
                  <span className="font-bold">3</span>
                  <span className="text-xs text-emerald-600 font-sans font-normal">Active Teams</span>
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 block font-mono font-semibold uppercase tracking-wider">Average Response Time</span>
                <span className="text-3xl font-light text-amber-600 font-mono flex items-baseline space-x-1.5 mt-1">
                  <span className="font-bold">19</span>
                  <span className="text-xs text-slate-500 font-sans font-normal">Minutes on site</span>
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 block font-mono font-semibold uppercase tracking-wider">Satisfaction Rate</span>
                <span className="text-3xl font-bold text-slate-900 font-mono mt-1 block">
                  99.4%
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-slate-200 space-y-4">
            <div className="text-xs text-slate-500 italic leading-relaxed">
              "Exquisite interior solutions and rapid response repairs right across Lusail, West Bay, and Doha."
            </div>

            <div className="space-y-2">
              <a
                href="tel:+97444998833"
                className="w-full py-2.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 rounded-sm text-xs font-bold tracking-widest uppercase text-center flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 animate-bounce" />
                <span>Call Dispatch: +974 4499 8833</span>
              </a>
              <a
                href="https://wa.me/97444998833"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 rounded-sm text-xs font-bold tracking-widest uppercase text-center flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Live Chat</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
