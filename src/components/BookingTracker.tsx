import { useState, useEffect, FormEvent } from 'react';
import { Search, MapPin, Calendar, Clock, User, Shield, AlertCircle, RefreshCw } from 'lucide-react';
import { Booking } from '../types';
import { INITIAL_BOOKINGS } from '../data';

interface BookingTrackerProps {
  lastCreatedBookingId: string | null;
}

export default function BookingTracker({ lastCreatedBookingId }: BookingTrackerProps) {
  const [searchId, setSearchId] = useState('');
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [allMyBookings, setAllMyBookings] = useState<Booking[]>([]);
  const [searchError, setSearchError] = useState('');

  // Hydrate local storage with initial values if empty, and fetch list
  const loadBookings = () => {
    const raw = localStorage.getItem('dutyfix_bookings');
    let list: Booking[] = [];
    if (!raw) {
      // populate standard default bookings for immediate rich trial
      localStorage.setItem('dutyfix_bookings', JSON.stringify(INITIAL_BOOKINGS));
      list = INITIAL_BOOKINGS;
    } else {
      try {
        list = JSON.parse(raw);
      } catch (e) {
        list = INITIAL_BOOKINGS;
      }
    }
    setAllMyBookings(list);
    return list;
  };

  useEffect(() => {
    const list = loadBookings();
    
    // Auto-select booking if there's a lastCreated id or look for default
    if (lastCreatedBookingId) {
      const found = list.find(b => b.id === lastCreatedBookingId);
      if (found) {
        setActiveBooking(found);
        setSearchId(lastCreatedBookingId);
      }
    } else if (list.length > 0) {
      // default select the first item for demonstration
      setActiveBooking(list[0]);
      setSearchId(list[0].id);
    }
  }, [lastCreatedBookingId]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearchError('');
    
    if (!searchId.trim()) {
      setSearchError('Please fill in a reference ID to track.');
      return;
    }

    const cleanedId = searchId.trim().toUpperCase();
    const list = loadBookings();
    const found = list.find(b => b.id === cleanedId || b.id.replace('DF-', '') === cleanedId);
    
    if (found) {
      setActiveBooking(found);
    } else {
      setSearchError(`Reference ID "${cleanedId}" not found in Doha dispatch logs.`);
      setActiveBooking(null);
    }
  };

  const handleSelectBooking = (bk: Booking) => {
    setActiveBooking(bk);
    setSearchId(bk.id);
    setSearchError('');
  };

  // Convert status to visual timeline step
  const getStatusStepIndex = (status: Booking['status']) => {
    const steps: Booking['status'][] = ['pending', 'confirmed', 'technician_assigned', 'in_progress', 'completed'];
    return steps.indexOf(status);
  };

  const timelineSteps = [
    { title: 'Registered / Diagnostic Pending', desc: 'Work order loaded into Qatar dispatch logs.' },
    { title: 'Job Confirmed & Scheduled', desc: 'Materials and inspection team prioritized.' },
    { title: 'Technician Assigned / Dispatching', desc: 'Service van loaded and en route to premises.' },
    { title: 'Active Inspection & Works', desc: 'Onsite certified execution conforming QC.' },
    { title: 'Quality Handover & Warranty', desc: 'Final load checks approved and site sanitized.' }
  ];

  const currentStepIdx = activeBooking ? getStatusStepIndex(activeBooking.status) : 0;

  return (
    <section id="tracker" className="py-20 bg-white border-b border-slate-200 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block mb-2">REAL-TIME JOB TRACKER</span>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 leading-tight">
            Track Your <span className="font-semibold text-slate-950">Booking Status</span>
          </h2>
          <p className="text-slate-500 font-light mt-2 text-xs sm:text-sm">
            Enter your order reference code (e.g., <code className="font-semibold text-slate-800 font-mono">DF-8492</code> or <code className="font-semibold text-slate-800 font-mono">DF-7493</code>) to track technician dispatch and work orders in Doha.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left panel: Quick search + My Bookings history */}
          <div className="col-span-1 lg:col-span-4 space-y-6">
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-sm space-y-4 shadow-sm">
              <h3 className="text-xs font-bold font-mono uppercase text-slate-900 tracking-wider">Search Dispatch Registry</h3>
              
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter Order Code (DF-XXXX)..."
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-sm text-xs uppercase font-mono tracking-wider focus:outline-none focus:border-slate-800"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-slate-900 hover:bg-slate-805 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
                  >
                    Track Status
                  </button>
                  <button
                    type="button"
                    onClick={() => { loadBookings(); setSearchError(''); }}
                    className="p-2.5 border border-slate-200 hover:bg-slate-100 rounded-sm text-slate-605 transition-colors cursor-pointer"
                    title="Refresh Log"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {searchError && (
                <div className="p-2.5 bg-red-50 text-red-700 rounded-sm border border-red-205 text-xs leading-relaxed flex items-start space-x-1.5 font-light animate-shake">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{searchError}</span>
                </div>
              )}
            </div>

            {/* My Active Bookings Panel */}
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-sm space-y-4 shadow-sm max-h-[350px] overflow-y-auto">
              <div className="flex justify-between items-baseline pb-2 border-b border-slate-200">
                <h3 className="text-xs font-bold font-mono uppercase text-slate-900 tracking-wider">My Active Projects</h3>
                <span className="text-[10px] font-mono text-slate-450">Total: {allMyBookings.length}</span>
              </div>

              <div className="space-y-2.5">
                {allMyBookings.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleSelectBooking(b)}
                    className={`w-full text-left p-4 rounded-sm border text-xs transition-all flex justify-between items-start cursor-pointer ${
                      activeBooking && activeBooking.id === b.id
                        ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="space-y-1 truncate max-w-[70%]">
                      <div className="flex items-center space-x-1.5">
                        <span className={`font-mono font-bold ${activeBooking && activeBooking.id === b.id ? 'text-amber-550' : 'text-slate-900'}`}>{b.id}</span>
                        <span className={`px-1.5 py-0.2 rounded-sm text-[9px] uppercase font-mono ${
                          b.urgency === 'emergency' ? 'bg-red-650 text-white text-[8px] tracking-widest' : b.urgency === 'urgent' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {b.urgency}
                        </span>
                      </div>
                      <span className="block truncate font-light text-xs">{b.subService}</span>
                      <span className="block text-[10px] text-slate-400 font-mono truncate">{b.location} &bull; {b.propertyType}</span>
                    </div>

                    <div className="text-right shrink-0 space-y-1">
                      <span className={`px-2 py-0.5 rounded-sm text-[9px] font-mono font-bold block uppercase border ${
                        b.status === 'completed'
                          ? 'border-emerald-300 text-emerald-800 bg-emerald-50'
                          : b.status === 'in_progress'
                          ? 'border-indigo-300 text-indigo-800 bg-indigo-50 animate-pulse'
                          : 'border-slate-200 text-slate-700 bg-slate-50'
                      }`}>
                        {b.status.replace('_', ' ')}
                      </span>
                      <span className="block text-[9px] text-slate-400 font-mono font-light">
                        {new Date(b.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </button>
                ))}

                {allMyBookings.length === 0 && (
                  <div className="text-center py-6 text-xs text-slate-400 font-light">
                    No active projects found. Submit a booking below to test real-time tracking!
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right panel: Timeline Progress details */}
          <div className="col-span-1 lg:col-span-8">
            {activeBooking ? (
              <div className="bg-slate-50 border border-slate-200 rounded-sm p-6 sm:p-8 shadow-sm space-y-8">
                
                {/* Header Info Banner */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200">
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-2xl font-light font-mono text-slate-900 tracking-wider">Order <span className="font-semibold text-slate-950">{activeBooking.id}</span></span>
                      <span className="px-2 py-0.5 bg-slate-900 text-white font-mono text-[9px] tracking-widest font-bold rounded-sm">
                        {activeBooking.serviceType.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-light font-mono">
                      Registered on {new Date(activeBooking.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                  </div>

                  <div className="text-left sm:text-right space-y-1">
                    <span className="text-[10px] font-mono block text-slate-450 tracking-wider">ASSIGNED ON-SITE TIER</span>
                    <span className="text-sm font-bold block text-slate-950 font-mono">{activeBooking.estimatedCost || 'Quote Pending'}</span>
                  </div>
                </div>

                {/* Grid attributes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-white rounded-sm border border-slate-200 text-xs text-slate-700 font-light flex items-start space-x-3 shadow-xs">
                    <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block text-slate-900 mb-0.5">Job Premises Location</strong>
                      <span>{activeBooking.location}, Doha, Qatar</span>
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded-sm border border-slate-200 text-xs text-slate-700 font-light flex items-start space-x-3 shadow-xs">
                    <Calendar className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block text-slate-900 mb-0.5">Preferred Visit Range</strong>
                      <span>{new Date(activeBooking.preferredDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>

                  <div className="col-span-1 sm:col-span-2 lg:col-span-1 p-4 bg-white rounded-sm border border-slate-200 text-xs text-slate-700 font-light flex items-start space-x-3 shadow-xs">
                    <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block text-slate-900 mb-0.5">Time Interval</strong>
                      <span className="font-mono">{activeBooking.preferredTimeSlot}</span>
                    </div>
                  </div>
                </div>

                {/* Main Progress Timeline Layout */}
                <div className="space-y-6">
                  <h4 className="text-[10px] font-mono uppercase text-slate-450 tracking-widest font-bold">LATEST DISPATCH LOG</h4>
                  
                  <div className="relative pl-6 sm:pl-8 space-y-6 sm:space-y-8 before:absolute before:left-[11px] before:sm:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-205">
                    {timelineSteps.map((step, idx) => {
                      const isCompleted = idx < currentStepIdx;
                      const isActive = idx === currentStepIdx;

                      return (
                        <div key={idx} className="relative flex flex-col sm:flex-row gap-2 sm:gap-6 text-xs text-slate-600">
                          {/* Circle indicators */}
                          <span className={`absolute -left-[14px] -sm:left-[17px] top-1 w-6 h-6 rounded-sm border flex items-center justify-center shrink-0 z-10 transition-colors ${
                            isCompleted
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : isActive
                              ? 'bg-slate-905 border-slate-905 text-white font-bold scale-110 shadow animate-pulse'
                              : 'bg-white border-slate-200 text-slate-400'
                          }`}>
                            {isCompleted ? '✓' : idx + 1}
                          </span>

                          <div className="sm:flex-1 pl-4 sm:pl-0">
                            <h5 className={`font-bold text-sm ${isActive ? 'text-slate-900' : isCompleted ? 'text-slate-700' : 'text-slate-400'}`}>
                              {step.title}
                            </h5>
                            <p className="font-light mt-0.5 text-[11px] leading-relaxed text-slate-500">{step.desc}</p>
                          </div>

                          {isActive && (
                            <div className="sm:w-1/3 pl-4 sm:pl-0 shrink-0">
                              <span className="px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-205 rounded-sm font-mono text-[9px] font-bold uppercase tracking-widest block w-fit mb-1.5 animate-pulse">
                                CURRENT STAGE
                              </span>
                              {activeBooking.assignedTechnician ? (
                                <div className="text-[10px] text-slate-700 font-light space-y-0.5 bg-white p-3.5 border border-slate-200 rounded-sm">
                                  <span className="text-[9px] text-slate-450 uppercase block font-mono">CHIEF ON-SITE DISPATCHED</span>
                                  <span className="font-bold flex items-center gap-1.5">
                                    <User className="w-3.5 h-3.5 text-slate-500" />
                                    {activeBooking.assignedTechnician}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-400 italic">Assigning nearest engineer van in {activeBooking.location}...</span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Fine print diagnostics note */}
                <div className="p-4 bg-slate-100 border border-slate-200 text-slate-500 rounded-sm flex items-start space-x-2 text-[11px] leading-normal font-light">
                  <Shield className="w-4.5 h-4.5 shrink-0 text-slate-500 mt-0.5" />
                  <div>
                    If you suspect immediate hazardous water leaks or live electrical sparking, do not await scheduled visits. Call the priority breakdown line <a href="tel:+97444998833" className="text-slate-900 font-bold underline">+974 4499 8833</a> or message our dispatch supervisors on WhatsApp on high priority.
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 rounded-sm p-12 text-center flex flex-col items-center justify-center space-y-4">
                <Search className="w-12 h-12 text-slate-350" />
                <h3 className="text-lg font-light text-slate-900">Select or Enter a Valid Booking ID</h3>
                <p className="text-xs text-slate-550 max-w-md">
                  We look after active properties in Doha. Try selecting one of the dummy profiles under "My Active Projects" or register your own using the Booking System below.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
