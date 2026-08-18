import { ServiceItem, GalleryItem, WhyUsFeature } from '../types';

export const COMPANY_INFO = {
  name: 'ACS Janitorial Services Inc.',
  headline: 'Professional Cleaning. Reliable Service.',
  tagline: 'Premier Commercial, Office & Deep Cleaning Solutions in Central Florida',
  phone: '+1 407-496-3884',
  phoneRaw: '+14074963884',
  phoneDisplay: '(407) 496-3884',
  whatsAppUrl: 'https://wa.me/+14074963884',
  googleMapsUrl: 'https://maps.app.goo.gl/apMR4kmhJ2zhuEdc9',
  logoMapsUrl: 'https://maps.app.goo.gl/NpGB66VijdEk4W4J9',
  address: 'Central Florida & Surrounding Areas, FL, USA',
  email: 'contact@acsjanitorial.com',
  workingHours: 'Monday - Saturday: 7:00 AM – 8:00 PM (24/7 Emergency & Night Service Available)',
  emergencyAvailable: '24/7 After-Hours Commercial Cleaning Upon Request',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'janitorial',
    title: 'Janitorial Services',
    shortDesc: 'Comprehensive daily and recurring janitorial solutions for buildings, facilities, and commercial properties.',
    fullDesc: 'Our janitorial programs ensure your facility maintains spotless sanitation daily. We handle trash removal, restroom sanitation, restocking consumables, vacuuming, hard floor buffing, and common area upkeep with strict quality control.',
    iconName: 'Building2',
    badge: 'Most Requested',
    idealFor: 'Corporate Offices, Schools, Medical Buildings & Commercial Plazas',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    features: [
      'Daily, bi-weekly, or custom scheduled visits',
      'Restroom deep sanitization & paper restocking',
      'Trash & recycling collection and disposal',
      'High-touch surface disinfection (CDC compliant)',
      'Lobby, entrance, and hallway maintenance',
      'Breakroom & kitchen hygiene care'
    ]
  },
  {
    id: 'commercial-cleaning',
    title: 'Commercial Cleaning',
    shortDesc: 'Tailored facility cleaning programs designed for high-traffic enterprises, retail stores, and warehouses.',
    fullDesc: 'We create pristine environments that impress your clients and boost team productivity. From retail showrooms to industrial spaces, we use industrial-grade equipment and non-toxic, eco-friendly cleaning agents.',
    iconName: 'Sparkles',
    badge: 'Enterprise Grade',
    idealFor: 'Retail Stores, Warehouses, Auto Dealerships & Fitness Centers',
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80',
    features: [
      'Customized cleaning schedules tailored to your business hours',
      'HEPA-filter vacuuming for superior indoor air quality',
      'Floor stripping, waxing & machine scrubbing',
      'Glass, partition, and interior window polishing',
      'EPA-certified hospital-grade disinfectants',
      'Detailed supervisory inspection logs'
    ]
  },
  {
    id: 'office-cleaning',
    title: 'Office Cleaning',
    shortDesc: 'Thorough workspace sanitization that keeps your desks, meeting rooms, and team areas healthy and productive.',
    fullDesc: 'A clean workplace reduces sick days and enhances professionalism. Our office cleaning crew meticulously sanitizes individual workstations, executive boardrooms, conference tables, computer peripherals, and communal coffee stations.',
    iconName: 'Briefcase',
    badge: 'Productivity Booster',
    idealFor: 'Law Firms, Tech Offices, Creative Agencies & Financial Institutions',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    features: [
      'Workstation & desk wipe-down with sensitive-tech cleaners',
      'Conference room reset & sanitization',
      'Carpet spot cleaning & edge vacuuming',
      'Computer screen, phone & keyboard gentle sanitization',
      'Kitchenette, microwave & refrigerator interior cleaning',
      'Discreet after-hours or daytime cleaning crews'
    ]
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning',
    shortDesc: 'Intensive top-to-bottom scrub down targeting hidden dust, grime, ventilation vents, and deep grime buildup.',
    fullDesc: 'Ideal for seasonal refresh, post-renovation, or initial contract onboarding. Our deep cleaning protocol reaches behind heavy furniture, inside cabinets, baseboards, grout lines, high ceiling vents, and deep carpet fibers.',
    iconName: 'ShieldCheck',
    badge: 'Complete Reset',
    idealFor: 'Annual Reviews, Pre/Post Lease Transfers & Audit Preparations',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
    features: [
      'High and low dusting (baseboards, crown molding, vents)',
      'Grout scrubbing & tile chemical deep rejuvenation',
      'Complete appliance interior & exterior detailing',
      'Door frames, light switches & wall spot cleaning',
      'Sanitization behind and under movable equipment',
      'Odor neutralization & deep fabric steaming'
    ]
  },
  {
    id: 'maintenance-cleaning',
    title: 'Maintenance Cleaning',
    shortDesc: 'Consistent, scheduled routine upkeep ensuring your facilities never lose their shine or sanitary standard.',
    fullDesc: 'Prevent wear and tear on your property assets. Our maintenance cleaning plans provide dependable, scheduled upkeep to preserve carpet longevity, prevent floor scratching, and maintain a spotless appearance every single day.',
    iconName: 'Wrench',
    badge: 'Long-term Care',
    idealFor: 'Property Managers, Multi-Tenant Buildings & Community Centers',
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80',
    features: [
      'Scheduled preventive upkeep checklists',
      'Hardwood & VCT floor burnishing and protective sealing',
      'Upholstery care and routine leather conditioning',
      'Restroom fixture descale and mold prevention',
      'Window frame, track, and ledge upkeep',
      'Proactive supply replenishment and inventory reporting'
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    title: 'Commercial Cleaning Project 1',
    category: 'Commercial & Office Cleaning',
    mapsUrl: 'https://maps.app.goo.gl/f2D53CypHVowJycC9',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
    description: 'Impeccable deep cleaning, floor finishing, and workspace sanitization for corporate clients in Central Florida.',
    tag: 'Verified Google Location Photo'
  },
  {
    id: 'gallery-2',
    title: 'Commercial Cleaning Project 2',
    category: 'Facility Maintenance & Janitorial',
    mapsUrl: 'https://maps.app.goo.gl/uxakywqT4UagVpSF8',
    imageUrl: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=900&q=80',
    description: 'High-traffic commercial floor scrubbing, glass polishing, and complete restroom hygiene overhaul.',
    tag: 'Verified Google Location Photo'
  },
  {
    id: 'gallery-3',
    title: 'Commercial Cleaning Project 3',
    category: 'Deep Cleaning & Floor Care',
    mapsUrl: 'https://maps.app.goo.gl/yZJB3PaB2Y7iW1319',
    imageUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80',
    description: 'Spotless results delivered on time with eco-friendly sanitizers and specialized extraction machinery.',
    tag: 'Verified Google Location Photo'
  }
];

export const WHY_CHOOSE_US: WhyUsFeature[] = [
  {
    id: 'reliable',
    title: '100% Reliability & On-Time Guarantee',
    description: 'We show up when promised, equipped with commercial gear and a vetted checklist. Your operations never experience unexpected delays.',
    iconName: 'Clock',
    highlight: 'Always On Schedule'
  },
  {
    id: 'insured',
    title: 'Fully Licensed, Bonded & Insured',
    description: 'Enjoy complete peace of mind. Our team is thoroughly background-checked, insured, and trained in OSHA safety standards.',
    iconName: 'Shield',
    highlight: '$2M Comprehensive Liability'
  },
  {
    id: 'eco-friendly',
    title: 'Eco-Friendly Green Cleaning',
    description: 'We use non-toxic, biodegradable, EPA-approved disinfectants that protect human health, pets, and our local environment.',
    iconName: 'Leaf',
    highlight: 'Safe & Sustainable'
  },
  {
    id: 'custom-schedules',
    title: 'Flexible Custom Schedules (24/7)',
    description: 'Early morning, overnight, or weekend crews available so your day-to-day business operations are never disrupted.',
    iconName: 'CalendarCheck',
    highlight: 'Zero Downtime'
  },
  {
    id: 'quality-control',
    title: 'Supervised Quality Inspections',
    description: 'Every job is overseen by experienced supervisors who run strict multi-point quality audits to guarantee excellence.',
    iconName: 'CheckCircle2',
    highlight: '5-Star Quality Standards'
  },
  {
    id: 'pricing',
    title: 'Transparent & Competitive Rates',
    description: 'No hidden fees, surprise surcharges, or locked-in rigid contracts. Clear itemized estimates tailored to your square footage.',
    iconName: 'DollarSign',
    highlight: 'Free Custom Estimates'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Marcus Sterling',
    role: 'Facility Manager',
    company: 'Metro Executive Suites',
    comment: 'ACS Janitorial Services Inc. has transformed our multi-floor office building. Their attention to detail and reliable night crew make our mornings a breeze!',
    rating: 5,
    city: 'Orlando, FL'
  },
  {
    name: 'Elena Rostova',
    role: 'Operations Director',
    company: 'SunState Health Clinic',
    comment: 'In healthcare, sanitization is critical. ACS delivers hospital-grade disinfection every single day without fail. Highly recommended!',
    rating: 5,
    city: 'Winter Park, FL'
  },
  {
    name: 'David Chen',
    role: 'Store Owner',
    company: 'Prime Retail Plaza',
    comment: 'The fastest quote response, amazing customer service on WhatsApp, and spotless floors every week. The best cleaning service in the area!',
    rating: 5,
    city: 'Kissimmee, FL'
  }
];

export const FAQS = [
  {
    question: 'How quickly can ACS Janitorial Services start cleaning our facility?',
    answer: 'We can usually conduct an on-site walkthrough within 24 hours and begin services immediately or on your preferred start date.'
  },
  {
    question: 'Do you bring your own cleaning equipment and supplies?',
    answer: 'Yes! We supply all commercial-grade vacuums, microfibers, floor scrubbers, and EPA-approved hospital-grade green cleaning agents.'
  },
  {
    question: 'Can you clean outside our normal business hours?',
    answer: 'Absolutely. We provide after-hours, evening, night, and weekend cleaning so your staff and clients are never disturbed.'
  },
  {
    question: 'Are your cleaners bonded and insured?',
    answer: 'Yes, ACS Janitorial Services Inc. is fully licensed, bonded, and insured with general liability and worker compensation coverage.'
  }
];
