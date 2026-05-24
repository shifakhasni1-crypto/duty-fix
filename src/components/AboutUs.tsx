import { CheckCircle2, ShieldCheck, Zap, Users, Trophy, Sparkles } from 'lucide-react';

export default function AboutUs() {
  const coreValues = [
    {
      icon: <Sparkles className="w-5 h-5 text-brand-gold" />,
      title: "Design & Care Cohabit",
      desc: "Interior design and preventative property maintenance under one single roof."
    },
    {
      icon: <Zap className="w-5 h-5 text-brand-gold" />,
      title: "24/7 Critical Standby",
      desc: "Emergency HVAC, plumbing, or power failure technicians dispatched within minutes."
    },
    {
      icon: <Users className="w-5 h-5 text-brand-gold" />,
      title: "Elite Workmanship",
      desc: "Our division chiefs and technicians are fully certified and undergo routine training."
    },
    {
      icon: <Trophy className="w-5 h-5 text-brand-gold" />,
      title: "Turnkey Control",
      desc: "From 3D plans to gypsum ceilings and corrective paint touch-ups, we oversee all details."
    }
  ];

  const valueChecklist = [
    'Interior Design & Maintenance Under One Roof',
    '24/7 Emergency Maintenance Support',
    'Experienced Technical Team',
    'Fast Response Time',
    'High-Quality Workmanship',
    'Affordable Service Packages',
    'Professional Project Management',
    'Customized Maintenance Contracts',
    'Reliable Customer Support'
  ];

  const industries = [
    { title: 'Residential Properties', subtitle: 'Villas & Apartments', icon: '🏰' },
    { title: 'Corporate Offices', subtitle: 'Smart workspaces & HQ blocks', icon: '🏢' },
    { title: 'Retail Stores', subtitle: 'High-end boutiques & showrooms', icon: '🏪' },
    { title: 'Restaurants & Cafés', subtitle: 'Aesthetic dining & kitchen fits', icon: '☕' },
    { title: 'Hotels & Hospitality', subtitle: 'Suites, lobbies & public areas', icon: '🏨' },
    { title: 'Healthcare Facilities', subtitle: 'Hospitals & specialty clinics', icon: '🏥' },
    { title: 'Educational Institutions', subtitle: 'Schools, academies & libraries', icon: '🏫' },
    { title: 'Industrial Facilities', subtitle: 'Warehouses & utility storage blocks', icon: '🏭' },
    { title: 'Government Projects', subtitle: 'Municipal spaces & public works', icon: '🏛️' }
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block">WHO WE ARE</span>
            <h2 className="text-3xl sm:text-4xl font-light text-slate-900 leading-tight">
              Designing luxury spaces. <br/>Maintaining <span className="font-semibold text-slate-950">operational excellence.</span>
            </h2>
            <p className="text-slate-600 leading-relaxed font-light text-base sm:text-lg">
              DUTYFIX is a trusted multidisciplinary service provider specializing in **Interior Design**, **Fit-Out**, **Renovation**, and **Property Maintenance**. Based in Qatar, we deliver creative design solutions, professional workmanship, and reliable maintenance services that keep properties operating efficiently and looking their best.
            </p>
            <p className="text-slate-500 leading-relaxed font-light text-sm">
              Whether you are looking to build a photorealistic 3D plan for your brand new villa, replace gypsum ceilings for a Corporate Office, or subscribe to an Annual Maintenance Contract (AMC) protecting your home against AC failure, DUTYFIX team handles every phase seamlessly.
            </p>
            
            {/* Value checklist grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              {valueChecklist.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-650 shrink-0 mt-0.5" />
                  <span className="font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            {/* Visual Grid Backdrop */}
            <div className="absolute inset-0 bg-slate-50 rounded-sm transform rotate-1 pointer-events-none" />
            <div className="relative bg-slate-100 text-slate-900 rounded-sm p-8 sm:p-12 border border-slate-200 shadow-sm overflow-hidden min-h-[420px] flex flex-col justify-between">
              {/* Soft light burst */}
              <div className="absolute -top-10 -right-10 w-44 h-44 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6 relative z-10">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-800 font-bold px-3 py-1 bg-white border border-slate-200 rounded-sm inline-block">THE DUTYFIX STANDARD</span>
                <h3 className="text-xl sm:text-2xl font-light font-display text-slate-900 leading-tight">
                  One Point of Responsibility <br/>for <span className="font-semibold text-slate-950">All Property Needs</span>
                </h3>
                <p className="text-slate-650 text-sm font-light leading-relaxed">
                  No more juggling multiple technicians, contractors, and decorators. Our teams are integrated. When our designers draw a space, our maintenance chiefs verify utility routing. This reduces downstream breakdowns and guarantees flawless aesthetics.
                </p>
              </div>

              {/* Stats bento indicators inside About us */}
              <div className="grid grid-cols-2 gap-6 pt-10 border-t border-slate-250 relative z-10">
                <div>
                  <span className="block text-3xl font-bold font-mono text-slate-900">100%</span>
                  <span className="text-xs text-slate-500 font-medium">Licensed Engineers & Techs</span>
                </div>
                <div>
                  <span className="block text-3xl font-bold font-mono text-slate-900">24/7/365</span>
                  <span className="text-xs text-slate-500 font-medium">Emergency Standby Dispatch</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose DUTYFIX cards */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block mb-2">PRO CONTRACTOR SUPERIORITIES</span>
            <h3 className="text-2xl sm:text-3xl font-light text-slate-900"><span className="font-semibold">Why Property Owners</span> Prefer DUTYFIX</h3>
            <p className="text-slate-500 text-xs font-light mt-2">
              We leverage decades of technical depth across Qatar's extreme climate challenges, ensuring ultimate durability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-6 rounded-sm relative hover:border-amber-600/50 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-sm bg-white shadow-sm flex items-center justify-center mb-4 border border-slate-200 text-amber-600">
                  {val.icon}
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">{val.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-light">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Industries We Serve Section */}
        <div className="bg-slate-100 text-slate-900 rounded-sm p-8 sm:p-12 relative overflow-hidden border border-slate-250">
          {/* Subtle backgrounds glowing */}
          <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 border-b border-slate-200 pb-8">
            <div className="space-y-2 max-w-xl">
              <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block">INDUSTRIES WE SERVE</span>
              <h3 className="text-2xl sm:text-3xl font-light text-slate-900">Vast Experience <span className="font-semibold text-slate-950">Across Sectors</span></h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">
                From high-end retail showrooms, restaurant fit-outs, safety-conscious educational buildings to premium luxury villas, we comply fully with QCD and municipal regulations.
              </p>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById('booking-system');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-4 lg:mt-0 px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded-sm tracking-widest uppercase hover:bg-slate-800 transition-all cursor-pointer shadow-sm"
            >
              Consult for Your Sector
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => (
              <div key={idx} className="flex items-center space-x-4 p-4 rounded-sm bg-white border border-slate-200 hover:border-slate-300 transition-colors shadow-sm">
                <span className="text-2xl pt-1 shrink-0">{ind.icon}</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{ind.title}</h4>
                  <p className="text-[11px] text-slate-500 font-light mt-0.5">{ind.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
