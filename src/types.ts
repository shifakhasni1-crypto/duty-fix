export interface Booking {
  id: string; // e.g., DF-4932
  fullName: string;
  companyName?: string;
  phone: string;
  email: string;
  serviceType: 'design' | 'maintenance' | 'amc';
  subService: string; // e.g., "Villa Interior Design", "Air Conditioning Repair"
  propertyType: string; // e.g., "Villa", "Apartment", "Office", "Commercial"
  location: string; // e.g., "West Bay", "The Pearl", "Lusail", "Al Waab"
  urgency: 'routine' | 'urgent' | 'emergency';
  preferredDate: string;
  preferredTimeSlot: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'technician_assigned' | 'in_progress' | 'completed';
  assignedTechnician?: string;
  estimatedCost?: string;
  createdAt: string;
}

export interface AMCPlan {
  id: string;
  name: string;
  price: string;
  billing: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  type: 'design' | 'maintenance';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  type: 'design' | 'fit-out' | 'maintenance';
  location: string;
}
