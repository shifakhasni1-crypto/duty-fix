import { PortfolioItem, Testimonial, AMCPlan, Booking } from './types';

export const QATAR_LOCATIONS = [
  'Doha Al Jadeeda', 'West Bay', 'The Pearl-Qatar', 'Lusail City', 'Al Waab', 'Msheireb Downtown', 'Al Sadd', 'Gharafa', 'Al Rayyan', 'Wakra', 'Khor', 'Duhail', 'Madinat Khalifa'
];

export const PROPERTY_TYPES = [
  'Villa', 'Apartment', 'Penthouse', 'Corporate Office', 'Retail Store / Showroom', 'Restaurant / Café', 'Hotel / Hospitality Suite', 'Warehouse / Industrial', 'Clinic / Healthcare Facility', 'Educational Institution'
];

export const DESIGN_SERVICES = [
  'Villa Interior Design',
  'Apartment Design',
  'Office Design',
  'Retail Design',
  'Restaurant & Café Design',
  'Space Planning',
  '3D Visualization'
];

export const FITOUT_SERVICES = [
  'Turnkey Fit-Out Solutions',
  'Gypsum & Ceiling Works',
  'Flooring Installation',
  'Carpentry & Joinery',
  'Electrical Works (Fit-Out)',
  'Plumbing Works (Fit-Out)',
  'Glass & Aluminum Works',
  'Painting & Decorative Finishes'
];

export const MAINTENANCE_SERVICES = [
  'Building Maintenance (General)',
  'Preventive Maintenance',
  'AC Repair & Servicing (HVAC)',
  'Electrical Troubleshooting & Repairs',
  'Leak Detection & Plumbing Repairs',
  'Waterproofing & Roof Protection',
  'Masonry Works & Tile Replacement',
  'Door, Cabinet & Carpentry Repairs',
  'Interior & Exterior Repainting',
  'Duct Cleaning',
  'Annual Maintenance Contract (AMC)'
];

export const AMC_PLANS: AMCPlan[] = [
  {
    id: 'amc-bronze',
    name: 'Basic Care (Bronze)',
    price: '199',
    billing: 'month',
    features: [
      '2 Preventive HVAC Maintenance Visits/Year',
      '2 Emergency Call-Outs (Plumbing/Electrical)',
      'Basic electrical troubleshooting',
      'Standard response within 4 hours',
      '90-Day workmanship warranty',
      'Routine annual inspection'
    ]
  },
  {
    id: 'amc-silver',
    name: 'Standard Pro (Silver)',
    price: '349',
    billing: 'month',
    popular: true,
    features: [
      '4 Preventive HVAC Maintenance Visits/Year',
      'Unlimited Emergency Call-Outs (24/7)',
      'Free minor parts replacements included',
      'Electrical, Plumbing & HVAC support',
      'Priority response within 2 hours',
      '1 Civil/Masonry touch-up visit/year',
      'Monthly property wellbeing checkup'
    ]
  },
  {
    id: 'amc-gold',
    name: 'Executive Elite (Gold)',
    price: '599',
    billing: 'month',
    features: [
      'Bi-monthly HVAC & Duct Sanitize Visits',
      'Elite 24/7 priority response (within 1 hr)',
      'All minor & major corrective mechanical issues',
      'Comprehensive Plumbing, Civil & Joinery',
      'Free general touch-up & painting once a year',
      'Dedicated facility manager supervisor',
      'Pre-negotiated material costs discounts'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Faisal Al-Thani',
    role: 'Villa Owner',
    location: 'The Pearl-Qatar',
    content: 'DUTYFIX completely transformed our villa in The Pearl. Their interior design team matched our vision down to the finest detail, and the turnkey fit-out was handed over on schedule. Highly professional execution!',
    rating: 5,
    type: 'design'
  },
  {
    id: 't2',
    name: 'Sarah Jenkins',
    role: 'Operations Director',
    company: 'Fintech Hub Middle East',
    content: 'We contracted DUTYFIX for an office renovation and HVAC maintenance plan. Their technicians are punctual, neat, and highly skilled. Their 24/7 support has saved us from critical AC issues multiple times.',
    rating: 5,
    type: 'maintenance'
  },
  {
    id: 't3',
    name: 'Khalid Al-Mansoori',
    role: 'Owner',
    company: 'Saffron Lounge Cafe',
    content: 'Exceptional joinery and lighting work for our café in Msheireb. The project supervisor updated us daily. They also handle our annual property maintenance contract which offers complete peace of mind.',
    rating: 5,
    type: 'design'
  }
] as any;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Modern Minimalist Villa',
    category: 'Interior Design',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    type: 'design',
    location: 'Al Waab, Doha'
  },
  {
    id: 'p2',
    title: 'Corporate Office Headquarters',
    category: 'Fit-Out & Renovation',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    type: 'fit-out',
    location: 'West Bay, Doha'
  },
  {
    id: 'p3',
    title: 'Luxury Retail Boutique Entrance',
    category: 'Glass & Trim Fit-Out',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    type: 'fit-out',
    location: 'The Pearl, Doha'
  },
  {
    id: 'p4',
    title: 'Gourmet Café & Bistro Interior',
    category: 'Turnkey Design & Fit-Out',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    type: 'design',
    location: 'Msheireb Downtown, Doha'
  },
  {
    id: 'p5',
    title: 'Chilled Water HVAC Overhaul',
    category: 'Preventive HVAC',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    type: 'maintenance',
    location: 'Lusail City, Doha'
  },
  {
    id: 'p6',
    title: 'Luxury Apartment Space Planning',
    category: '3D Planning',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    type: 'design',
    location: 'Lusail Marina'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'DF-7493',
    fullName: 'Jassem Al-Kuwari',
    phone: '+974 5511 2233',
    email: 'j.alkuwari@domain.qa',
    serviceType: 'design',
    subService: 'Villa Interior Design',
    propertyType: 'Villa',
    location: 'West Bay',
    urgency: 'routine',
    preferredDate: '2026-06-02',
    preferredTimeSlot: '10:00 AM - 12:00 PM',
    message: 'Seeking a premium contemporary design for our brand new villa extension.',
    status: 'confirmed',
    assignedTechnician: 'Eng. Ahmad (Senior Architect)',
    estimatedCost: 'Quote Pending Inspection',
    createdAt: '2026-05-23T10:30:00Z'
  },
  {
    id: 'DF-8492',
    fullName: 'Mariam Mahmoud',
    phone: '+974 3344 5566',
    email: 'm.mahmoud@gmail.com',
    serviceType: 'maintenance',
    subService: 'AC Repair & Servicing (HVAC)',
    propertyType: 'Apartment',
    location: 'Al Sadd',
    urgency: 'emergency',
    preferredDate: '2026-05-24',
    preferredTimeSlot: 'ASAP (Emergency Callout)',
    message: 'Master bedroom AC split unit leaking water and blowing warm air. Unbearable in this heat.',
    status: 'technician_assigned',
    assignedTechnician: 'Suresh Kumar (HVAC Lead)',
    estimatedCost: 'QR 250 (Basic emergency callout + diagnostic)',
    createdAt: '2026-05-24T11:45:00Z'
  }
];
