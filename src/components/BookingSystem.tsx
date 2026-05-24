import { useState, useEffect, FormEvent } from 'react';
import { 
  CheckCircle, ShieldAlert, Sparkles, 
  MapPin, Clock, Home, ArrowRight, ArrowLeft, Send,
  Wrench, Palette, CreditCard, ChevronRight, HelpCircle
} from 'lucide-react';
import { 
  QATAR_LOCATIONS, PROPERTY_TYPES, 
  DESIGN_SERVICES, FITOUT_SERVICES, MAINTENANCE_SERVICES 
} from '../data';
import { Booking } from '../types';

interface BookingSystemProps {
  preSelectedType: 'design' | 'maintenance' | 'amc' | null;
  preSelectedService: string | null;
  onBookingCreated: (booking: Booking) => void;
  onClearPreSelections: () => void;
}

export default function BookingSystem({ 
  preSelectedType, 
  preSelectedService, 
  onBookingCreated,
  onClearPreSelections
}: BookingSystemProps) {
  
  // Wizards steps: 1 = Category & Details, 2 = Property & Scheduling, 3 = Review & Submit
  const [step, setStep] = useState(1);

  // Form states
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('+974 ');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<'design' | 'maintenance' | 'amc'>('maintenance');
  const [subService, setSubService] = useState('');
  const [propertyType, setPropertyType] = useState('Villa');
  const [location, setLocation] = useState('West Bay');
  const [urgency, setUrgency] = useState<'routine' | 'urgent' | 'emergency'>('routine');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('09:00 AM - 12:00 PM');
  const [message, setMessage] = useState('');
  
  // Tracker support states
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [createdRefId, setCreatedRefId] = useState('');
  const [validationError, setValidationError] = useState('');

  // Auto pick preSelected factors
  useEffect(() => {
    if (preSelectedType) {
      setServiceType(preSelectedType);
      
      // Auto assign sub-service if provided
      if (preSelectedService) {
        setSubService(preSelectedService);
      } else {
        // Fallback defaults
        if (preSelectedType === 'design') setSubService(DESIGN_SERVICES[0]);
        else if (preSelectedType === 'maintenance') setSubService(MAINTENANCE_SERVICES[0]);
        else if (preSelectedType === 'amc') setSubService('Annual Maintenance Contract (AMC)');
      }
      
      // Focus on the booking system section
      const element = document.getElementById('booking-system');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [preSelectedType, preSelectedService]);

  // Adjust sub-services list when category shifts
  useEffect(() => {
    if (!preSelectedService) {
      if (serviceType === 'design') {
        setSubService(DESIGN_SERVICES[0]);
      } else if (serviceType === 'maintenance') {
        setSubService(MAINTENANCE_SERVICES[0]);
      } else {
        setSubService('Annual Maintenance Contract (AMC)');
      }
    }
  }, [serviceType]);

  const handleNextStep = () => {
    setValidationError('');

    if (step === 1) {
      if (!fullName.trim()) {
        setValidationError('Full Name is required to register booking.');
        return;
      }
      if (!phone.replace('+974', '').trim() || phone.length < 9) {
        setValidationError('Please enter a valid Qatar phone number.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setValidationError('Please enter a valid email address.');
        return;
      }
      if (!subService) {
        setValidationError('Please select a specific service request.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!preferredDate) {
        setValidationError('Please select a preferred inspection date.');
        return;
      }
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setValidationError('');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  // Perform estimation
  const estimateCost = () => {
    if (serviceType === 'design') {
      return { cost: 'FREE (QR 0)', label: 'Design Consultation & Initial Inspection' };
    }
    if (serviceType === 'amc') {
      if (subService.includes('Bronze')) return { cost: 'QR 199/month', label: 'Bronze Care Subscription' };
      if (subService.includes('Silver')) return { cost: 'QR 349/month', label: 'Silver Pro Subscription' };
      if (subService.includes('Gold')) return { cost: 'QR 599/month', label: 'Executive Gold Subscription' };
      return { cost: 'Quote on Custom Inspection', label: 'Bespoke Annual Maintenance Contract' };
    }

    // Maintenance pricing
    let base = 250; // standard callout
    if (urgency === 'urgent') base = 350;
    if (urgency === 'emergency') base = 450;
    
    return { cost: `QR ${base}`, label: `Basic Diagnostics & Dispatch Fee (${urgency.toUpperCase()})` };
  };

  const costEst = estimateCost();

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // double check fields
    if (!fullName || !phone || !email || !preferredDate) {
      setValidationError('Please ensure all required fields are complete before submitting.');
      return;
    }

    // Generate random Reference ID
    const refNum = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `DF-${refNum}`;

    const newBooking: Booking = {
      id: referenceId,
      fullName,
      companyName: companyName || undefined,
      phone,
      email,
      serviceType,
      subService,
      propertyType,
      location,
      urgency,
      preferredDate,
      preferredTimeSlot: urgency === 'emergency' ? 'ASAP (Emergency Callout)' : preferredTimeSlot,
      message: message || undefined,
      status: urgency === 'emergency' ? 'technician_assigned' : 'pending',
      assignedTechnician: urgency === 'emergency' ? 'Ahmad Jamil (General Supervisor)' : undefined,
      estimatedCost: costEst.cost,
      createdAt: new Date().toISOString()
    };

    // Save in local storage
    const existingRaw = localStorage.getItem('dutyfix_bookings');
    let existingList: Booking[] = [];
    if (existingRaw) {
      try {
        existingList = JSON.parse(existingRaw);
      } catch (err) {
        existingList = [];
      }
    }
    existingList.unshift(newBooking);
    localStorage.setItem('dutyfix_bookings', JSON.stringify(existingList));

    // Notify state parent
    onBookingCreated(newBooking);

    // Set success panel states
    setCreatedRefId(referenceId);
    setIsSubmitSuccess(true);
    setStep(1); // Reset step inside the form for next registrations
  };

  const handleBookAnother = () => {
    setIsSubmitSuccess(false);
    setCreatedRefId('');
    setFullName('');
    setCompanyName('');
    setPhone('+974 ');
    setEmail('');
    setValidationError('');
    setMessage('');
    setPreferredDate('');
    onClearPreSelections();
  };

  return (
    <section id="booking-system" className="py-20 bg-slate-50 scroll-mt-12 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block mb-2">INTELLIGENT INTEGRATION</span>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 leading-tight">
            Schedule an <span className="font-semibold text-slate-950">Assessment or Urgent Service</span>
          </h2>
          <p className="text-slate-505 font-light mt-2 text-xs sm:text-sm">
            Our diagnostic forms sync directly with localized dispatch vans throughout Qatar. Secure, schedule and execute under 3 minutes.
          </p>
        </div>

        {isSubmitSuccess ? (
          /* SUCCESS PAGE */
          <div className="bg-white border border-slate-250 p-8 sm:p-12 rounded-sm shadow-sm max-w-2xl mx-auto text-center space-y-8 animate-fadeIn">
            <div className="inline-flex p-4 bg-emerald-50 text-emerald-600 rounded-sm border border-emerald-200">
              <CheckCircle className="w-12 h-12" />
            </div>

            <div className="space-y-3">
              <span className="text-xs uppercase font-mono tracking-widest text-emerald-700 font-bold block">Ref Code: {createdRefId}</span>
              <h3 className="text-2xl font-light text-slate-900">Booking Confirmed <span className="font-semibold text-slate-950">Successfully</span>!</h3>
              <p className="text-slate-600 font-light text-sm max-w-md mx-auto leading-relaxed">
                Assalaam alaykum, <span className="font-semibold text-slate-900">{fullName}</span>. Your work order request is registered. An SMS confirmation was routed to <span className="font-semibold text-slate-800 font-mono">{phone}</span>.
              </p>
            </div>

            {/* Simulated Live Action Checklist */}
            <div className="bg-slate-50 text-left p-6 rounded-sm border border-slate-200 space-y-4">
              <h4 className="text-xs font-bold font-mono text-slate-700 uppercase tracking-widest">WHAT HAPPENS NEXT?</h4>
              <ul className="space-y-2.5 text-xs text-slate-600 font-light">
                <li className="flex items-start space-x-2">
                  <span className="w-4 h-4 rounded-sm bg-slate-900 text-white flex items-center justify-center font-mono text-[9px] shrink-0 mt-0.5 font-bold">1</span>
                  <span>Our coordinator will review coordinates and call you to finalize the scheduled window.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-4 h-4 rounded-sm bg-slate-900 text-white flex items-center justify-center font-mono text-[9px] shrink-0 mt-0.5 font-bold">2</span>
                  <span>If your issue is an <strong className="text-red-650 font-bold uppercase">Emergency</strong>, our technical dispatch van has already been alerted to plan the route to <strong>{location}</strong>.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-4 h-4 rounded-sm bg-slate-900 text-white flex items-center justify-center font-mono text-[9px] shrink-0 mt-0.5 font-bold">3</span>
                  <span>You can track your real-time technicians status above in the <strong>Track Order</strong> tab using code <strong className="font-mono text-slate-900 font-bold">{createdRefId}</strong>.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={() => {
                  const element = document.getElementById('tracker');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex-1 py-3 bg-slate-905 hover:bg-slate-800 text-amber-500 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
              >
                Track Booking Status Now
              </button>
              <button
                onClick={handleBookAnother}
                className="flex-1 py-3 border border-slate-300 hover:bg-slate-50 text-slate-705 font-bold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer"
              >
                Request Another Service
              </button>
            </div>
          </div>
        ) : (
          /* MULTI STEP WIZARD FORM */
          <div className="bg-white rounded-sm border border-slate-250 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-5xl mx-auto">
            
            {/* Left side summary dynamic tracker */}
            <div className="lg:col-span-4 bg-slate-950 text-white p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
              <div className="space-y-8">
                <div>
                  <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-amber-500 block font-bold">TICKET CONSTRUCTOR</span>
                  <h3 className="text-base font-bold font-display mt-1 text-white">Your Request Summary</h3>
                </div>

                <div className="space-y-4 text-xs font-light">
                  {/* Category Pill */}
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-sm bg-slate-900 text-amber-500 border border-slate-800">
                      {serviceType === 'design' ? <Palette className="w-4 h-4" /> : serviceType === 'amc' ? <CreditCard className="w-4 h-4" /> : <Wrench className="w-4 h-4" />}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">CATEGORY TYPE</span>
                      <span className="font-semibold text-slate-200 capitalize">{serviceType === 'amc' ? 'Annual Contract (AMC)' : serviceType}</span>
                    </div>
                  </div>

                  {/* Sub Service Selected */}
                  {subService && (
                    <div className="flex items-center space-x-3 border-t border-slate-900 pt-3">
                      <div className="p-2 rounded-sm bg-slate-905 text-amber-500 border border-slate-800">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-mono">SPECIFIC WORKS</span>
                        <span className="font-semibold text-slate-200 truncate max-w-[200px] block">{subService}</span>
                      </div>
                    </div>
                  )}

                  {/* Location Chosen */}
                  <div className="flex items-center space-x-3 border-t border-slate-900 pt-3">
                    <div className="p-2 rounded-sm bg-slate-905 text-amber-500 border border-slate-800">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">LOCATION (QATAR)</span>
                      <span className="font-semibold text-slate-200">{location || 'Not Selected'}</span>
                    </div>
                  </div>

                  {/* Date Preferences */}
                  {preferredDate && (
                    <div className="flex items-center space-x-3 border-t border-slate-900 pt-3">
                      <div className="p-2 rounded-sm bg-slate-905 text-amber-500 border border-slate-800">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-mono">SCHEDULE TIME</span>
                        <span className="font-semibold text-slate-200">{preferredDate} &bull; {urgency === 'emergency' ? 'ASAP' : preferredTimeSlot}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Instant Fee Calculation Display */}
              <div className="bg-slate-900 p-4 rounded-sm mt-8 border border-slate-800 space-y-1.5">
                <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest font-bold block">TENTATIVE INVOICING TIER</span>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs font-semibold text-slate-200">{costEst.label}</span>
                </div>
                <div className="text-xl font-mono font-bold text-white flex items-baseline">
                  <span>{costEst.cost}</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-normal font-light">
                  * consultation visits are complimentary. Diagnostic rates cover certified technician dispatches, leak sound sensors, or AC gas checkups.
                </p>
              </div>
            </div>

            {/* Right side form */}
            <form onSubmit={handleFormSubmit} className="lg:col-span-8 p-8 sm:p-10 space-y-6 flex flex-col justify-between">
              
              {/* Validation alert */}
              {validationError && (
                <div className="p-3 bg-red-50 text-red-650 border border-red-200 rounded-sm text-xs font-medium flex items-center space-x-2 animate-pulse">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* STEP 1: Categories & Coordinates */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-150">
                    <div>
                      <span className="text-[10px] font-mono text-amber-700 uppercase tracking-widest font-bold">STEP 01 OF 03</span>
                      <h4 className="text-sm font-bold text-slate-905">Contact Details & Service Needs</h4>
                    </div>
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-sm">Primary</span>
                  </div>

                  {/* General / Maintenance / AMC categories tabs */}
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => { setServiceType('maintenance'); onClearPreSelections(); }}
                      className={`py-3 px-2 rounded-sm border text-xs font-bold uppercase tracking-wider transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${
                        serviceType === 'maintenance' 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-350'
                      }`}
                    >
                      <Wrench className="w-4 h-4" />
                      <span>Repair</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setServiceType('design'); onClearPreSelections(); }}
                      className={`py-3 px-2 rounded-sm border text-xs font-bold uppercase tracking-wider transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${
                        serviceType === 'design' 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-350'
                      }`}
                    >
                      <Palette className="w-4 h-4" />
                      <span>Design</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setServiceType('amc'); onClearPreSelections(); }}
                      className={`py-3 px-2 rounded-sm border text-xs font-bold uppercase tracking-wider transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${
                        serviceType === 'amc' 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-350'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>AMC Plan</span>
                    </button>
                  </div>

                  {/* Specific Service Dropdowns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Service Required *</label>
                      <select
                        value={subService}
                        onChange={(e) => setSubService(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                      >
                        {serviceType === 'design' && (
                          <>
                            <optgroup label="Interior Projects">
                              {DESIGN_SERVICES.map((ds, idx) => <option key={idx} value={ds}>{ds}</option>)}
                            </optgroup>
                            <optgroup label="Ceilings, Floors & Carpentry (Fit-out)">
                              {FITOUT_SERVICES.map((fs, idx) => <option key={idx} value={fs}>{fs}</option>)}
                            </optgroup>
                          </>
                        )}
                        {serviceType === 'maintenance' && (
                          <>
                            <optgroup label="Mechanical & General Maintenance">
                              {MAINTENANCE_SERVICES.map((ms, idx) => <option key={idx} value={ms}>{ms}</option>)}
                            </optgroup>
                          </>
                        )}
                        {serviceType === 'amc' && (
                          <>
                            <option value="Bronze Plan Care">AMC: Basic Care (Bronze) Plan - QR 199/m</option>
                            <option value="Silver Plan Care">AMC: Standard Pro (Silver) Plan - QR 349/m</option>
                            <option value="Gold Plan Care">AMC: Executive Gold Plan - QR 599/m</option>
                            <option value="Custom General Inquiry">AMC: Customizable Package Quote</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Urgency Level *</label>
                      <select
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value as any)}
                        disabled={serviceType === 'design' || serviceType === 'amc'}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900 disabled:opacity-60"
                      >
                        <option value="routine">Routine (Inspection within 72 hrs)</option>
                        <option value="urgent">Urgent (Technical deployment under 24 hrs)</option>
                        <option value="emergency">EMERGENCY (24/7 Crew Dispatch ASAP)</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Full Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. Faisal Al-Kuwari"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Company Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Qatar Tech Corp (Optional)"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Phone Number *</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900 font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Email Address *</label>
                      <input
                        type="email"
                        placeholder="e.g. contact@domain.qa"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Location & Scheduling */}
              {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-150">
                    <div>
                      <span className="text-[10px] font-mono text-amber-705 uppercase tracking-widest font-bold">STEP 02 OF 03</span>
                      <h4 className="text-sm font-bold text-slate-900">Property Details & Schedule</h4>
                    </div>
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-bold rounded-sm flex items-center space-x-1">
                      <Home className="w-3.5 h-3.5 text-slate-600" />
                      <span>Property</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Property Type *</label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                      >
                        {PROPERTY_TYPES.map((pt, idx) => <option key={idx} value={pt}>{pt}</option>)}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Location (Qatar) *</label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                      >
                        {QATAR_LOCATIONS.map((loc, idx) => <option key={idx} value={loc}>{loc}</option>)}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Preferred Date *</label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 block">Time Slot *</label>
                      <select
                        value={preferredTimeSlot}
                        onChange={(e) => setPreferredTimeSlot(e.target.value)}
                        disabled={urgency === 'emergency'}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-905 disabled:opacity-60"
                      >
                        <option value="09:00 AM - 12:00 PM">09:00 AM - 12:00 PM (Morning)</option>
                        <option value="12:00 PM - 03:00 PM">12:00 PM - 03:00 PM (Afternoon)</option>
                        <option value="03:00 PM - 06:00 PM">03:00 PM - 06:00 PM (Late Afternoon)</option>
                        <option value="06:05 PM - 09:00 PM">06:00 PM - 09:00 PM (Evening Support)</option>
                      </select>
                    </div>
                  </div>

                  {urgency === 'emergency' && (
                    <div className="p-3.5 bg-red-50 text-red-700 border border-red-250 rounded-sm text-xs space-y-1">
                      <span className="font-bold uppercase block tracking-wider animate-pulse flex items-center">
                        🚨 IMMEDIATE DISPATCH ACTIVE
                      </span>
                      <span>By choosing Emergency support, our team ignores standard time slots and attempts to route a technician crew to <strong>{location}</strong> as fast as physical traffic allows.</span>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 3: Review & Custom Message */}
              {step === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-150">
                    <div>
                      <span className="text-[10px] font-mono text-amber-705 uppercase tracking-widest font-bold">STEP 03 OF 03</span>
                      <h4 className="text-sm font-bold text-slate-900">Brief & Confirm Submission</h4>
                    </div>
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-bold rounded-sm">Finalize</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">Details / Special Instructions / Safe Directions</label>
                    <textarea
                      placeholder="Please outline any details, specific symptoms, gate numbers, or exact requirements to help our diagnostic engineer prepare materials..."
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-900"
                    />
                  </div>

                  {/* High Quality Assurance Stamp */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm flex items-start space-x-3 text-xs text-slate-600 leading-normal">
                    <ShieldAlert className="w-5 h-5 shrink-0 text-amber-655 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 font-bold block">Certified Compliance Safe Execution</strong>
                      Our technicians adhere to premium property-care protocols. We cover our shoes, keep work fields isolated, and perform meticulous post-completion sanitizations.
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Actions */}
              <div className="pt-6 border-t border-slate-150 flex justify-between items-center mt-6">
                <div>
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="px-4 py-2.5 bg-white border border-slate-200 rounded-sm text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors flex items-center space-x-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                </div>

                <div>
                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all flex items-center space-x-2 cursor-pointer"
                    >
                      <span>Continue Assessment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-6 py-3 bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-widest rounded-sm shadow-sm transition-all flex items-center space-x-2 cursor-pointer animate-pulse"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Appointment</span>
                    </button>
                  )}
                </div>
              </div>

            </form>
          </div>
        )}

      </div>
    </section>
  );
}
