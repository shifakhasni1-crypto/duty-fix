import { Phone, Mail, MapPin, Shield, Calendar, Clock, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export default function Footer({ onNavigateSection }: FooterProps) {
  
  const designLinks = [
    'Villa Interior Design',
    'Apartment Design',
    'Office Design',
    'Retail Design',
    'Space Planning',
    '3D Visualization'
  ];

  const maintenanceLinks = [
    'AC Repair & Servicing',
    'Electrical Troubleshooting',
    'Leak Detection & Plumbing',
    'Annual Maintenance Plans',
    'Civil Works & Waterproofing',
    'Emergency Breakdown Dispatches'
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
        
        {/* Brand Details Block */}
        <div className="col-span-1 lg:col-span-4 space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-light font-sans text-white tracking-widest leading-none">
              DUTY<span className="font-semibold text-amber-500">FIX</span>
            </h1>
            <span className="text-[10px] uppercase tracking-widest block text-amber-500 font-mono font-bold leading-none">
              Designing Spaces. Maintaining Excellence.
            </span>
          </div>

          <p className="text-xs text-slate-400 font-light leading-relaxed max-w-sm">
            DUTYFIX is Qatar's premium integrated service contractor providing customized high-end interior planning, turnkey workplace fit-out works, and certified emergency maintenance support. We protect properties and refine interiors under one single roof.
          </p>

          <div className="space-y-2">
            <h5 className="text-[10px] font-bold text-white uppercase tracking-widest font-mono">SUPPORT STENCIL</h5>
            <div className="space-y-1.5 text-xs font-light">
              <a href="tel:+97444998833" className="flex items-center space-x-2 text-slate-300 hover:text-amber-500 transition-colors">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-mono font-medium">+974 4499 8833 (24h Hotline)</span>
              </a>
              <a href="mailto:info@dutyfix.qa" className="flex items-center space-x-2 text-slate-300 hover:text-amber-500 transition-colors">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-mono">info@dutyfix.qa</span>
              </a>
            </div>
          </div>
        </div>

        {/* Links Column: Design */}
        <div className="col-span-1 lg:col-span-3 space-y-4">
          <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono border-b border-slate-900 pb-2">
            Design & Fit-Out
          </h4>
          <ul className="space-y-2 text-xs font-light">
            {designLinks.map((link, idx) => (
              <li key={idx}>
                <button
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-amber-500 transition-colors text-left"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column: Maintenance */}
        <div className="col-span-1 lg:col-span-3 space-y-4">
          <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono border-b border-slate-900 pb-2">
            Property Maintenance
          </h4>
          <ul className="space-y-2 text-xs font-light">
            {maintenanceLinks.map((link, idx) => (
              <li key={idx}>
                <button
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-amber-500 transition-colors text-left"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Location & Certs */}
        <div className="col-span-1 lg:col-span-2 space-y-4">
          <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono border-b border-slate-900 pb-2">
            Corporate Stance
          </h4>
          <p className="text-xs font-light text-slate-400 leading-relaxed">
            Floor 9, West Bay Commercial Tower, Doha, Qatar.
          </p>
          <div className="space-y-2 pt-2">
            <div className="flex items-center space-x-1 px-2.5 py-1 bg-slate-900 rounded-sm font-mono text-[9px] text-slate-300 w-fit border border-slate-800">
              <span>CR: 128492/QATAR</span>
            </div>
            <div className="flex items-center space-x-1 px-2.5 py-1 bg-slate-900 rounded-sm font-mono text-[9px] text-slate-300 w-fit border border-slate-800">
              <span>CDD APPROVED STAMP</span>
            </div>
          </div>
        </div>

      </div>

      {/* Under footer lines */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-slate-500">
        <div>
          &copy; {new Date().getFullYear()} DUTYFIX Interior Design, Fit-Out & Property Maintenance. All rights reserved.
        </div>
        
        <div className="flex space-x-4">
          <button onClick={() => onNavigateSection('about')} className="hover:underline hover:text-slate-400">About Us</button>
          <span>&bull;</span>
          <button onClick={() => onNavigateSection('services')} className="hover:underline hover:text-slate-400">Terms of Work</button>
          <span>&bull;</span>
          <button onClick={() => onNavigateSection('amc')} className="hover:underline hover:text-slate-400">AMC SLA</button>
        </div>
      </div>

    </footer>
  );
}
