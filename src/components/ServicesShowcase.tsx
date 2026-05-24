import { useState } from 'react';
import { 
  Palette, Hammer, Wrench, Compass, Layers, 
  Lightbulb, ShieldCheck, CheckSquare, Search,
  ArrowUpRight, HeartHandshake, Snowflake, Droplet, 
  Paintbrush, Construction, Calendar, LayoutGrid
} from 'lucide-react';

interface ServicesShowcaseProps {
  onSelectService: (serviceName: string, category: 'design' | 'maintenance') => void;
}

export default function ServicesShowcase({ onSelectService }: ServicesShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'design' | 'fitout' | 'maintenance'>('design');
  const [searchQuery, setSearchQuery] = useState('');

  const designCategories = [
    {
      title: "Luxury Interior Design",
      icon: <Palette className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Villa Interior Design", desc: "Contemporary & classic bespoke private villas" },
        { name: "Apartment Design", desc: "Space-optimized luxurious high-rise apartments" },
        { name: "Office Design", desc: "Ergonomic & productive corporate standard workspaces" },
        { name: "Retail Design", desc: "High-conversion luxury boutiques & showrooms" },
        { name: "Restaurant & Café Design", desc: "Atmospheric culinary spaces & visual concepts" }
      ]
    },
    {
      title: "Space Planning & Modeling",
      icon: <Compass className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Space Planning", desc: "Optimized floor layouts, traffic flow & ergonomic positioning" },
        { name: "3D Visualization", desc: "Photorealistic HD scene renders & walkthrough video tours" }
      ]
    }
  ];

  const fitoutCategories = [
    {
      title: "Turnkey Installations",
      icon: <Layers className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Turnkey Fit-Out Solutions", desc: "End-to-end design implementation & material sourcing" },
        { name: "Gypsum & Ceiling Works", desc: "Acoustic, suspended, decorative and wet gypsum ceilings" },
        { name: "Flooring Installation", desc: "Elegant marble, parquet, epoxy & high-traffic carpet tiles" },
        { name: "Carpentry & Joinery", desc: "Bespoke cabinets, panels & architectural wood features" }
      ]
    },
    {
      title: "Utility Fitting",
      icon: <Hammer className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Electrical Works", desc: "Approved cable routing, utility wiring & switchboard integration" },
        { name: "Plumbing Works", desc: "High-grade water supply lines & internal drainage piping" },
        { name: "Glass & Aluminum Works", desc: "Sleek partition profiles, storefront facades & double-glazed frames" },
        { name: "Painting Services", desc: "Premium interior/exterior coats & custom decorative finishes" }
      ]
    }
  ];

  const maintenanceCategories = [
    {
      title: "CORE HELPLINES (Emergency Available)",
      icon: <Wrench className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Building Maintenance", desc: "Routine general upkeep of properties & corrective checks" },
        { name: "Preventive Maintenance", desc: "Prescheduled system optimization and hazard checks" },
        { name: "Corrective Maintenance", desc: "Remedial replacement of broken utilities or structural blocks" },
        { name: "Emergency Repairs", desc: "24/7 callouts for burst piping, blackouts, or failed AC systems" }
      ]
    },
    {
      title: "HVAC Maintenance",
      icon: <Snowflake className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Air Conditioning Installation", desc: "Standard split, VRF, packaged unit & ducted systems" },
        { name: "AC Repair & Servicing", desc: "Gas charge, fan/compressor troubleshooting, leak resolution" },
        { name: "Duct Cleaning", desc: "Deep HVAC sanitizer extraction & antimicrobial cleanouts" },
        { name: "Preventive HVAC Maintenance", desc: "Routine filter, tray, and mechanical checks to secure efficiency" }
      ]
    },
    {
      title: "Electrical & Plumbing",
      icon: <Lightbulb className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Electrical Troubleshooting", desc: "Isolate tripping breakers, short circuits & dimming indicators" },
        { name: "Lighting Installation", desc: "Spotlights, modern LED profiles, pendant fixtures & exterior floods" },
        { name: "Distribution Board Maintenance", desc: "Safe tightening, load-balancing & corrective breaker replacement" },
        { name: "Wiring & Rewiring", desc: "Ducting extension, structured data lines & cable upgrades" },
        { name: "Leak Detection & Repair", desc: "Slab acoustic/thermal diagnostic scanning and spot plumbing fixes" },
        { name: "Water Tank Maintenance", desc: "Flushing, pressure sanitizing & food-safety grade chemical washes" },
        { name: "Pipe Installation", desc: "Corrosion-resistant copper/PPR replacement conduits" },
        { name: "Drain Cleaning", desc: "Mechanical spiral snaking & pressure grease trap hydrojetting" }
      ]
    },
    {
      title: "Civil, Carpentry & Finishes",
      icon: <Construction className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Masonry Works", desc: "Premium tile fixing, hollow concrete installation & wall plastering" },
        { name: "Tile Replacement", desc: "Flawless matching repair of chipped bathroom or courtyard tiles" },
        { name: "Waterproofing", desc: "Liquid membrane application in wet zones, balconies & roof spaces" },
        { name: "Concrete Repairs", desc: "Integrity grout injections & anti-carbonation skin applications" },
        { name: "Door Repairs", desc: "Lock substitution, hinge realignment & automated door tune-ups" },
        { name: "Cabinet Repairs", desc: "Hinge updates, drawer runner replacements & kitchen timber care" },
        { name: "Furniture Maintenance", desc: "Varnish refinishing, structural tightening & surface restoration" },
        { name: "Custom Woodwork", desc: "Bespoke storage boards, partition frames & decor enhancements" },
        { name: "Interior Painting", desc: "Emulsion washable paint, features/accent walls & precise taping" },
        { name: "Exterior Painting", desc: "Weatherproof weather-shield elastomeric coatings for villa shells" },
        { name: "Decorative Finishes", desc: "Stucco, velvet coats, marble finishes & lime-washing" },
        { name: "Repainting & Touch-Ups", desc: "Fast corrective localized patch restoration and color matching" }
      ]
    },
    {
      title: "Facility Management",
      icon: <ShieldCheck className="w-5 h-5 text-brand-gold" />,
      items: [
        { name: "Routine Inspections", desc: "Comprehensive structural, mechanical, electrical & health audits" },
        { name: "Asset Maintenance", desc: "Lifecycle cataloging & planned preventative work scheduling" },
        { name: "Property Care Services", desc: "Custom periodic deep-clean status checks for expatriate landlords" }
      ]
    }
  ];

  const getFilteredItems = (): Array<{ name: string; desc: string; categoryTitle: string; tab: 'design' | 'fitout' | 'maintenance' }> => {
    const list: any[] = [];
    
    designCategories.forEach(cat => cat.items.forEach(it => list.push({ ...it, categoryTitle: cat.title, tab: 'design' })));
    fitoutCategories.forEach(cat => cat.items.forEach(it => list.push({ ...it, categoryTitle: cat.title, tab: 'fitout' })));
    maintenanceCategories.forEach(cat => cat.items.forEach(it => list.push({ ...it, categoryTitle: cat.title, tab: 'maintenance' })));

    if (!searchQuery) {
      return list.filter(item => item.tab === activeTab);
    }

    return list.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryTitle.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredItems = getFilteredItems();

  const handleBook = (name: string, tab: 'design' | 'fitout' | 'maintenance') => {
    const bookingType = tab === 'design' || tab === 'fitout' ? 'design' : 'maintenance';
    onSelectService(name, bookingType);
  };

  return (
    <section id="services" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs uppercase text-amber-700 tracking-widest font-bold block mb-2">COMPLETE CAPABILITIES</span>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 leading-tight">
            Our <span className="font-semibold text-slate-950">Multidisciplinary Services</span>
          </h2>
          <p className="text-slate-500 font-light mt-2 text-xs sm:text-sm">
            Professional design planners partnering with seasoned technical execution teams. Select any service below to schedule an assessment.
          </p>
        </div>

        {/* Controls: Tabs & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="inline-flex p-1 bg-slate-200/60 rounded-sm border border-slate-200/80 w-full md:w-auto overflow-x-auto shrink-0">
            <button
              onClick={() => { setActiveTab('design'); setSearchQuery(''); }}
              className={`flex-1 md:flex-none px-5 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'design' && !searchQuery
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Interior Design
            </button>
            <button
              onClick={() => { setActiveTab('fitout'); setSearchQuery(''); }}
              className={`flex-1 md:flex-none px-5 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'fitout' && !searchQuery
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Fit-Out Solutions
            </button>
            <button
              onClick={() => { setActiveTab('maintenance'); setSearchQuery(''); }}
              className={`flex-1 md:flex-none px-5 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'maintenance' && !searchQuery
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Maintenance & Repairs
            </button>
          </div>

          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search services (AC, Gypsum, Leak)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-sm text-xs focus:outline-none focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Results Info */}
        {searchQuery && (
          <div className="text-xs text-slate-500 mb-6">
            Found <span className="font-bold text-slate-800">{filteredItems.length}</span> services matching your search:
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isDesign = item.tab === 'design';
            const isFitout = item.tab === 'fitout';
            
            return (
              <div 
                key={idx}
                className="bg-white border border-slate-200 rounded-sm p-6 shadow-sm hover:shadow-md hover:border-slate-400 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="px-2 py-0.5 rounded-sm bg-slate-100 text-slate-600 font-mono text-[9px] uppercase tracking-wider font-semibold">
                      {item.categoryTitle || (isDesign ? "Interior Design" : isFitout ? "Fit-out" : "Maintenance")}
                    </span>
                    <span className={`w-2 h-2 rounded-sm ${isDesign ? 'bg-amber-550' : isFitout ? 'bg-slate-500' : 'bg-red-500'}`} />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-mono">24h Response Guarantee</span>
                  <button
                    onClick={() => handleBook(item.name, item.tab)}
                    className="flex items-center space-x-1 text-xs font-bold text-amber-800 hover:text-amber-950 transition-colors"
                  >
                    <span>Request Booking</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12 bg-white rounded-sm border border-dashed border-slate-300">
              <span className="text-slate-400 text-xs block mb-1">No specific services found matching search query.</span>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                No worries! Submit a custom request through our general Booking System and our inspection chiefs will do a custom diagnostic.
              </p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  handleBook('General Maintenance Works', 'maintenance');
                }}
                className="mt-4 px-5 py-2 bg-slate-900 text-white font-bold text-xs rounded-sm uppercase tracking-widest hover:bg-slate-800 transition-all"
              >
                Book Custom Support
              </button>
            </div>
          )}
        </div>

        {/* Live Service Prompt Badge */}
        <div className="mt-12 p-6 bg-slate-100 text-slate-900 rounded-sm border border-slate-250 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-[10px] font-bold font-mono text-amber-800 uppercase tracking-[0.2em] flex items-center justify-center md:justify-start">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-2" />
              QATAR CIVIL DEFENSE & MUNICIPALITY COMPLIANT
            </h4>
            <p className="text-xs text-slate-500 font-light">
              All electrical rewiring, diagnostic load trials, architectural designs and fire-proof ceiling coatings adhere strictly to QCS 2014 standards.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <a 
              href="tel:+97444998833" 
              className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 rounded-sm text-xs font-bold uppercase tracking-widest transition-colors shadow-sm"
            >
              Inquire Compliance
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
