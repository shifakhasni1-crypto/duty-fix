import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Landmark } from 'lucide-react';
import { QATAR_LOCATIONS, PROPERTY_TYPES } from '../data';

export default function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('+974 ');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState('Interior Design');
  const [propertyType, setPropertyType] = useState('Villa');
  const [location, setLocation] = useState('West Bay');
  const [message, setMessage] = useState('');
  
  const [isSuccessfullySubmitted, setIsSuccessfullySubmitted] = useState(false);
  const [errorStatus, setErrorStatus] = useState('');

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorStatus('');

    if (!fullName.trim()) {
      setErrorStatus('Please provide your full name.');
      return;
    }
    if (!phone.replace('+974', '').trim() || phone.length < 9) {
      setErrorStatus('Please provide a valid Qatar mobile number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorStatus('Please provide a valid email address.');
      return;
    }
    if (!message.trim()) {
      setErrorStatus('Please detail your requirements inside the message block.');
      return;
    }

    // Success state
    setIsSuccessfullySubmitted(true);
  };

  const handleResetForm = () => {
    setIsSuccessfullySubmitted(false);
    setFullName('');
    setCompanyName('');
    setPhone('+974 ');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left information column */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block">HEADQUARTERS CONTACT</span>
              <h2 className="text-3xl sm:text-4xl font-light text-slate-900 leading-tight">
                Request a <span className="font-semibold text-slate-950">Custom Turnkey Quotation</span>
              </h2>
              <p className="text-slate-600 font-light text-xs sm:text-sm leading-relaxed">
                Planning a corporate office refurbishment or custom woodwork joinery in Doha? Fill out our quote wizard. Our estimation officers will analyze guidelines, arrange site logs, and outline a robust proposal under 24 hours.
              </p>
            </div>

            {/* Business Contact Cards */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3.5 p-4 rounded-sm bg-white border border-slate-200 shadow-xs">
                <div className="p-2.5 bg-slate-900 text-white rounded-sm border border-slate-200 shrink-0">
                  <MapPin className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-wider">Headquarters Office Location</h4>
                  <p className="text-xs font-semibold text-slate-900 mt-1">Floor 9, West Bay Commercial Tower, Doha, Qatar</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 rounded-sm bg-white border border-slate-200 shadow-xs">
                <div className="p-2.5 bg-slate-900 text-white rounded-sm border border-slate-200 shrink-0">
                  <Mail className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-wider">General Contracting Inquiries</h4>
                  <a href="mailto:projects@dutyfix.qa" className="text-xs font-bold text-amber-700 hover:text-amber-800 transition-colors block mt-1">projects@dutyfix.qa</a>
                  <a href="mailto:info@dutyfix.qa" className="text-[11px] text-slate-400 font-mono block">info@dutyfix.qa</a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 rounded-sm bg-white border border-slate-200 shadow-xs">
                <div className="p-2.5 bg-slate-900 text-white rounded-sm border border-slate-200 shrink-0">
                  <Phone className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-wider">Direct Estimates Office Desk</h4>
                  <a href="tel:+97444998833" className="text-xs font-bold text-slate-900 font-mono block mt-1">+974 4499 8833</a>
                  <span className="text-[10px] text-slate-400 font-light block mt-0.5">Sunday to Thursday &bull; 08:00 AM - 05:00 PM</span>
                </div>
              </div>
            </div>

            {/* ISO Compliant Stamp */}
            <div className="p-4 bg-slate-950 text-white rounded-sm border border-slate-900 flex items-center space-x-3.5 shadow-sm">
              <ShieldCheck className="w-8 h-8 text-amber-500 shrink-0" />
              <div>
                <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest font-bold block">FIDELITY SECURED</span>
                <span className="text-[11px] leading-relaxed block text-slate-300 font-light">All structural fit-out materials and plumbing parts use original manufacturer certified elements with standard warranties.</span>
              </div>
            </div>
          </div>

          {/* Right inquiry form card */}
          <div className="col-span-1 lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-sm shadow-sm p-8 sm:p-10">
              
              {isSuccessfullySubmitted ? (
                <div className="text-center py-12 space-y-6 animate-fadeIn">
                  <div className="inline-flex p-4 bg-emerald-50 text-emerald-600 rounded-sm border border-emerald-200">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-light text-slate-900">Quotation Request <span className="font-semibold text-slate-950">Routed</span></h3>
                    <p className="text-slate-500 font-light text-xs max-w-md mx-auto leading-relaxed">
                      Thank you for submitting your custom fit-out & design requirements. Our chief estimators will inspect the request parameters and reach out within 1 business day.
                    </p>
                  </div>
                  <button
                    onClick={handleResetForm}
                    className="px-5 py-3 bg-slate-900 text-white font-bold text-xs rounded-sm uppercase tracking-widest hover:bg-slate-805 transition-all cursor-pointer"
                  >
                    Submit Another Request &rarr;
                  </button>
                </div>
              ) : (
                <form onSubmit={handleGeneralSubmit} className="space-y-6">
                  
                  <div className="pb-4 border-b border-slate-150">
                    <h3 className="text-lg font-bold text-slate-955">Apply for Free Estimation</h3>
                    <p className="text-xs text-slate-450 font-light mt-1">
                      Our commercial and residential estimation desk will reach back to you shortly.
                    </p>
                  </div>

                  {errorStatus && (
                    <div className="p-3 bg-red-50 text-red-650 border border-red-200 rounded-sm text-xs text-center font-medium animate-pulse">
                      {errorStatus}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Full Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. Faisal Al-Thani"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Company Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Doha Developments (Optional)"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-705 block">Phone Number *</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Email Address *</label>
                      <input
                        type="email"
                        placeholder="e.g. contact@domain.qa"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-750 block">Service Required *</label>
                      <select
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white"
                      >
                        <option value="Interior Design & Planning">Interior Design & 3D walkthroughs</option>
                        <option value="Turnkey Commercial Fit-out">Turnkey Commercial Fit-out & Renovation</option>
                        <option value="Gypsum Ceiling & Lighting Installation">Gypsum Ceiling & Lighting Installation</option>
                        <option value="Marble & Parquet Flooring">Marble & Parquet Flooring Fit-out</option>
                        <option value="Bespoke Cabinetry & Joinery">Bespoke Cabinetry & Joinery Works</option>
                        <option value="Annual Maintenance Contract (AMC)">Annual Maintenance Contract (AMC)</option>
                        <option value="Emergency Diagnostic Overhaul">Emergency Mechanical/HVAC Overhaul</option>
                        <option value="Other Custom Civil Renovation">Other Custom Renovation / Paint Works</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-750 block">Property Type *</label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white"
                      >
                        {PROPERTY_TYPES.map((pt, idx) => <option key={idx} value={pt}>{pt}</option>)}
                      </select>
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-semibold text-slate-750 block">Location (Qatar) *</label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white"
                      >
                        {QATAR_LOCATIONS.map((loc, idx) => <option key={idx} value={loc}>{loc}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-750 block">Message Details *</label>
                    <textarea
                      placeholder="Please trace measurements, room scopes, AC models, ceiling height guidelines or material guidelines so we arrive with complete calculators..."
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-800 focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-905 hover:bg-slate-900 text-white font-bold uppercase tracking-widest text-xs rounded-sm shadow-sm transition-all cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>Get Free Quote</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
