import { Phone, MessageSquare, ShieldAlert, AlertTriangle } from 'lucide-react';

export default function EmergencySection() {
  return (
    <section className="bg-red-50/70 text-slate-900 relative overflow-hidden py-12 border-y border-red-200">
      {/* Background subtle diagonal texture */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_50%,#000_50%,#000_75%,transparent_75%,transparent)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 max-w-2xl">
          <div className="p-3 bg-red-650 text-white rounded-sm border border-red-200 shrink-0 shadow animate-pulse">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-700 font-bold block">🚨 Urgent Dispatch 24/7/365</span>
            <h2 className="text-2xl sm:text-3xl font-light text-slate-900 leading-tight">Need Immediate Service <span className="font-semibold text-slate-950">Assistance?</span></h2>
            <p className="text-slate-650 text-xs sm:text-sm font-light leading-relaxed">
              Our active emergency plumbers, AC corrective technicians, and electricians are standing by. We guarantee rapid arrival times across Doha, Lusail, West Bay & the Pearl. No prior contract needed.
            </p>
          </div>
        </div>

        {/* Helpline action cards */}
        <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
          <a
            href="tel:+97444998833"
            className="flex-1 lg:flex-initial flex items-center justify-center space-x-2 px-6 py-4 bg-red-700 hover:bg-red-800 text-white rounded-sm font-bold uppercase tracking-wider text-xs transition-all shadow-sm"
          >
            <Phone className="w-4 h-4 animate-bounce shrink-0" />
            <span>Call Hotline: +974 4499 8833</span>
          </a>

          <a
            href="https://wa.me/97444998833"
            target="_blank"
            rel="noreferrer"
            className="flex-1 lg:flex-initial flex items-center justify-center space-x-2 px-6 py-4 bg-white hover:bg-slate-50 text-emerald-800 border border-emerald-300 rounded-sm font-bold uppercase tracking-wider text-xs transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>WhatsApp Emergency Support</span>
          </a>
        </div>

      </div>
    </section>
  );
}
