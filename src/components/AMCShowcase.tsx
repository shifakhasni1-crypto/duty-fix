import { CheckCircle, ShieldAlert, BadgeInfo, CheckCircle2 } from 'lucide-react';
import { AMC_PLANS } from '../data';
import { AMCPlan } from '../types';

interface AMCShowcaseProps {
  onSelectPlan: (planName: string) => void;
}

export default function AMCShowcase({ onSelectPlan }: AMCShowcaseProps) {
  
  const amcBenefits = [
    { title: "Priority Service Response", desc: "AMC subscribers bypass standard scheduling lanes with maximum 2-hour response guarantees." },
    { title: "Reduced Cumulative Repair Costs", desc: "Regular calibration and maintenance prevents catastrophic emergency component failures by up to 60%." },
    { title: "Scheduled Routine Visits", desc: "Bi-annual or quarterly checklist-driven engineering audits to keep lines working seamlessly." },
    { title: "Extended Mechanical Asset Lifespan", desc: "Keep critical, high-cost HVAC compressors and distribution breakers operating within temperature thresholds." },
    { title: "Improved Real Estate Valuation", desc: "A robust, documented log of professional building health audits increases landlord rental yields & resale values." }
  ];

  return (
    <section id="amc" className="py-20 bg-slate-100 text-slate-900 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase text-amber-800 tracking-widest font-bold block mb-2">ANNUAL MAINTENANCE CONTRACTS</span>
          <h2 className="text-3xl sm:text-4xl font-light leading-tight text-slate-900">
            Qatar <span className="font-semibold text-slate-950">Annual Maintenance Packages</span>
          </h2>
          <p className="text-slate-500 font-light mt-2 text-xs sm:text-sm">
            Protect your property assets against extreme heatwaves and sudden utilities failures with certified, prompt engineering support.
          </p>
        </div>

        {/* Pricing Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {AMC_PLANS.map((plan) => (
            <div 
              key={plan.id}
              className={`p-8 rounded-sm border transition-all flex flex-col justify-between ${
                plan.popular 
                  ? 'bg-white border-2 border-slate-950 relative shadow-lg' 
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-widest leading-none rounded-sm">
                  RECOMMENDED FOR QATAR ENVIRONMENT
                </span>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                  <p className="text-xs text-slate-500 font-light mt-1">
                    Complete mechanical, electrical, cooling and civil protection.
                  </p>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-xs text-slate-400 font-mono font-medium">Starts QR</span>
                  <span className="text-4xl font-extrabold text-slate-950 font-mono">{plan.price}</span>
                  <span className="text-xs text-slate-400 font-mono font-medium">/{plan.billing}</span>
                </div>

                <ul className="space-y-3 pt-6 border-t border-slate-150">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2.5 text-xs text-slate-600">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? 'text-amber-700' : 'text-slate-400'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => onSelectPlan(`AMC Plan: ${plan.name}`)}
                  className={`w-full py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-slate-900 hover:bg-slate-850 text-white shadow-sm'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-350'
                  }`}
                >
                  Configure & Subscribe Plan
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 sm:p-12 rounded-sm border border-slate-250 shadow-sm">
          <div className="col-span-1 lg:col-span-5 space-y-4">
            <span className="font-mono text-[9px] uppercase text-amber-800 tracking-[0.2em] font-bold block">WHY SECURE AN AMC VALUE?</span>
            <h3 className="text-xl sm:text-2xl font-light text-slate-900">
              Preventative Safeguards <span className="font-semibold text-slate-950">Save Thousands</span>
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed font-light">
              Qatar's extreme summertime humidity places massive stress on air conditioning systems. Unmaintained ducts clog with condensation, leading to compressor burnout and high replacement costs. A premium AMC is the cheapest financial shield for smart landlords.
            </p>
            
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-sm flex items-start space-x-3 text-xs text-amber-900 leading-relaxed font-light">
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-750" />
              <div>
                <span className="font-bold block text-amber-800">Did You Know?</span>
                Over 78% of household wiring short circuits in Doha are triggered by overloaded water pumps and HVAC capacitors drawing peak amperage under heavy humidity cycles.
              </div>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-7 space-y-4">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold mb-2">EXECUTIVE BENEFITS CHECKS</h4>
            <div className="space-y-3">
              {amcBenefits.map((benefit, bIdx) => (
                <div key={bIdx} className="flex items-start space-x-3.5 p-3 rounded-sm bg-slate-50 hover:bg-slate-100/50 transition-all border border-slate-200">
                  <div className="p-1.5 rounded-sm bg-white border border-slate-150 text-amber-700">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{benefit.title}</h5>
                    <p className="text-xs text-slate-500 font-light mt-0.5 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
