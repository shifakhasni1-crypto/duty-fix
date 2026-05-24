import { ClipboardList, Target, Landmark, HardHat, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function WorkProcess() {
  const steps = [
    {
      id: 'step-1',
      num: '01',
      title: 'Consultation & Site Inspection',
      icon: <ClipboardList className="w-5 h-5 text-amber-600" />,
      desc: 'Our senior engineer visits your premises anywhere in Qatar to take accurate measurements, check utility wiring, and clarify your interior vision.'
    },
    {
      id: 'step-2',
      num: '02',
      title: 'Design / Maintenance Assessment',
      icon: <Target className="w-5 h-5 text-amber-600" />,
      desc: 'Architects map initial 3D drafts, or maintenance supervisors draft a detailed technical diagnostics audit highlighting critical vulnerabilities.'
    },
    {
      id: 'step-3',
      num: '03',
      title: 'Proposal & Quotation',
      icon: <Landmark className="w-5 h-5 text-amber-600" />,
      desc: 'You receive a detailed, fully itemized financial proposal. Zero hidden costs, complete breakdown of materials and labor timelines.'
    },
    {
      id: 'step-4',
      num: '04',
      title: 'Project Execution',
      icon: <HardHat className="w-5 h-5 text-amber-600" />,
      desc: 'Our certified technical squads deploy under strict safety supervision, complying fully with Qatar municipality construction guidelines.'
    },
    {
      id: 'step-5',
      num: '05',
      title: 'Quality Inspection',
      icon: <ShieldCheck className="w-5 h-5 text-amber-600" />,
      desc: 'Our internal quality assurance officers run rigorous load audits, temperature tracking on HVAC outlets, and surface finish alignments.'
    },
    {
      id: 'step-6',
      num: '06',
      title: 'Handover & Ongoing Support',
      icon: <HeartHandshake className="w-5 h-5 text-amber-600" />,
      desc: 'Enjoy a professional walkthrough. Plus, gain continuing peace of mind with our 24/7 post-completion maintenance support warranty.'
    }
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block mb-2">METHODICAL EXECUTION</span>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 leading-tight">
            Our <span className="font-semibold text-slate-905">Work Process</span>
          </h2>
          <p className="text-slate-500 font-light mt-2 text-xs sm:text-sm">
            From the initial site assessment to meticulous handover, our operational processes are clean, transparent, and prompt.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          
          {/* Subtle connecting lines backdrops */}
          <div className="hidden lg:block absolute top-[4.5rem] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 -z-5 pointer-events-none" />

          {steps.map((step, idx) => (
            <div 
              key={step.id}
              className="group bg-slate-50 border border-slate-200 p-8 rounded-sm relative hover:bg-white hover:border-slate-400 hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="w-11 h-11 rounded-sm bg-white shadow-sm flex items-center justify-center border border-slate-200 transition-colors">
                  {step.icon}
                </div>
                <span className="font-mono text-2xl font-bold text-slate-200 group-hover:text-amber-700/20 transition-colors">
                  {step.num}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-905 mb-2 transition-colors">
                {step.title}
              </h3>
              
              <p className="text-xs text-slate-500 font-light leading-relaxed">
                {step.desc}
              </p>

              {/* Step indicator pill on hover */}
              <div className="absolute top-0 right-8 transform -translate-y-1/2">
                <span className="px-2.5 py-1 bg-slate-900 text-white font-mono text-[9px] uppercase tracking-widest font-bold rounded-sm shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  STAGE {idx + 1}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic call to action prompt */}
        <div className="mt-16 text-center">
          <button
            onClick={() => {
              const el = document.getElementById('booking-system');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm duration-350 transition-all cursor-pointer shadow-sm"
          >
            Schedule Your Free Site Visit Now &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
