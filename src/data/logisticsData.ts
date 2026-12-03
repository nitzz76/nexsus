export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  sla: string;
  imageUrl: string;
  imageAlt: string;
}

export interface TradeHub {
  id: string;
  name: string;
  country: string;
  portCode: string;
  role: string;
  lat: number;
  lng: number;
  transitFromChennai: string;
  frequency: string;
  customsSla: string;
  activeCorridors: string[];
  imageUrl: string;
}

export const COMPANY_INFO = {
  name: 'Nexus Logistics & Export Pvt Ltd',
  shortName: 'NEXUS',
  domain: 'nexuslogisticglobal.com',
  email: 'exports@nexuslogisticglobal.com',
  phone: '+91 99440 11008',
  hqAddress:
    '290, Narasimman St, Dandeeswarar Nagar, Rose Avenue, Pallikaranai, Chennai, Tamil Nadu 600100, India',
  colomboOffice: 'Colombo Maritime & Air Cargo Desk, Sri Lanka',
  heroImage:
    'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=75&fm=webp',
  portImage:
    'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=75&fm=webp',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'air-freight',
    code: 'NX-01',
    title: 'Air Freight Forwarding',
    subtitle: 'Priority Express & Consolidated Air Cargo',
    description:
      'Time-critical global airlift from Chennai (MAA) and Colombo (CMB) with direct carrier allocations, dangerous goods handling, and tarmac-to-door visibility.',
    highlights: [
      'Next-Flight-Out & Consolidated Charters',
      'IATA-Compliant Hazmat & Pharma Cold Chain',
      'Real-Time AWB Milestone Telemetry',
    ],
    sla: '24–72h Global Transit',
    imageUrl:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=700&q=75&fm=webp',
    imageAlt: 'Commercial cargo aircraft in flight',
  },
  {
    id: 'ocean-freight',
    code: 'NX-02',
    title: 'Ocean Freight (FCL / LCL)',
    subtitle: 'Deep-Sea Container & Breakbulk Lines',
    description:
      'Seamless port-to-port and door-to-door maritime freight via Chennai, Ennore, Kattupalli, and Colombo transshipment hubs across 120+ global ports.',
    highlights: [
      '20ft / 40ft / High-Cube & Reefer Containers',
      'Weekly LCL Consolidation Corridors',
      'Out-of-Gauge & Project Cargo Chartering',
    ],
    sla: '99.2% Schedule Reliability',
    imageUrl:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=700&q=75&fm=webp',
    imageAlt: 'Container vessel loaded at international seaport',
  },
  {
    id: 'road-trucking',
    code: 'NX-03',
    title: 'Road Trucking & Haulage',
    subtitle: 'Pan-India & Cross-Border Fleet Network',
    description:
      'GPS-tracked container trailers, flatbed haulers, and bonded LTL fleets connecting industrial manufacturing zones directly to seaports and airports.',
    highlights: [
      '20ft / 40ft Skeleton & Low-Bed Trailers',
      'GPS Geofenced Fleet Telemetry',
      'Port Drayage & Factory Stuffing',
    ],
    sla: 'Zero-Delay Port Gate-In',
    imageUrl:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=700&q=75&fm=webp',
    imageAlt: 'Heavy freight transport truck on highway',
  },
  {
    id: 'customs-clearance',
    code: 'NX-04',
    title: 'Customs Clearance & Brokerage',
    subtitle: 'Automated ICEGATE & Global Compliance',
    description:
      'Licensed customs house brokerage ensuring frictionless import/export clearance, HS classification, duty optimization, and regulatory inspections.',
    highlights: [
      'Electronic Shipping Bill & BOE Filing',
      'EPCG, Advance Auth & Duty Drawback',
      'FSSAI, PQ, AQ & Phytosanitary Desk',
    ],
    sla: '< 6h Document Turnaround',
    imageUrl:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=700&q=75&fm=webp',
    imageAlt: 'Port container terminal and customs inspection yard',
  },
  {
    id: 'warehousing',
    code: 'NX-05',
    title: 'Warehousing & Distribution',
    subtitle: 'Bonded Storage & Export Fulfillment',
    description:
      'Strategic warehousing hubs near Chennai ports and Sri Lanka corridors with WMS inventory control, palletization, cross-docking, and order fulfillment.',
    highlights: [
      'Customs Bonded & General Storage',
      'Pick, Pack, Barcode & Palletization',
      'Multi-SKU Export Consolidation',
    ],
    sla: '24/7 CCTV & WMS Sync',
    imageUrl:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=75&fm=webp',
    imageAlt: 'Modern distribution warehouse with racked pallets',
  },
  {
    id: 'packing-crating',
    code: 'NX-06',
    title: 'Packing, Crating & Lashing',
    subtitle: 'ISPM-15 Export Packaging & Pest Control',
    description:
      'Heavy-duty industrial crating, vacuum barrier foil packing, flat-rack container lashing, and certified general pest control / fumigation for export compliance.',
    highlights: [
      'ISPM-15 Heat-Treated Wooden Crates',
      'Heavy Machinery Container Lashing & Chocking',
      'Certified Export Fumigation & Pest Control',
    ],
    sla: '100% Export Survey Pass',
    imageUrl:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=700&q=75&fm=webp',
    imageAlt: 'Export cargo pallets and crating operations',
  },
];

export const TRADE_HUBS: TradeHub[] = [
  {
    id: 'chennai',
    name: 'Chennai HQ',
    country: 'India',
    portCode: 'INMAA',
    role: 'Global Command & South India Gateway',
    lat: 13.0827,
    lng: 80.2707,
    transitFromChennai: 'Origin Hub (0h)',
    frequency: 'Daily Air & Sea Departures',
    customsSla: 'ICEGATE Priority Desk',
    activeCorridors: ['Colombo', 'Singapore', 'Dubai', 'Rotterdam'],
    imageUrl:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=75&fm=webp',
  },
  {
    id: 'colombo',
    name: 'Colombo Hub',
    country: 'Sri Lanka',
    portCode: 'LKCMB',
    role: 'Indian Ocean Transshipment Hub',
    lat: 6.9271,
    lng: 79.8612,
    transitFromChennai: '1.5h Air / 2 Days Sea',
    frequency: '3x Daily Feeder + Air',
    customsSla: '4h Transshipment Release',
    activeCorridors: ['Chennai', 'Dubai', 'Singapore', 'Europe'],
    imageUrl:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=75&fm=webp',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    portCode: 'SGSIN',
    role: 'ASEAN & APAC Consolidation Hub',
    lat: 1.3521,
    lng: 103.8198,
    transitFromChennai: '4h Air / 5 Days Sea',
    frequency: 'Daily Mainline Vessel',
    customsSla: 'TradeNet Instant',
    activeCorridors: ['Chennai', 'Colombo', 'Tokyo', 'Sydney'],
    imageUrl:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=75&fm=webp',
  },
  {
    id: 'dubai',
    name: 'Dubai Jebel Ali',
    country: 'UAE',
    portCode: 'AEDXB',
    role: 'MENA & Africa Redistribution Hub',
    lat: 25.2048,
    lng: 55.2708,
    transitFromChennai: '4h Air / 6 Days Sea',
    frequency: 'Daily Air + 4x Weekly Sea',
    customsSla: 'Mirsal-2 Pre-Clearance',
    activeCorridors: ['Chennai', 'Colombo', 'Rotterdam', 'Riyadh'],
    imageUrl:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=75&fm=webp',
  },
  {
    id: 'rotterdam',
    name: 'Rotterdam',
    country: 'Netherlands',
    portCode: 'NLRTM',
    role: 'European Union Maritime Gateway',
    lat: 51.9244,
    lng: 4.4777,
    transitFromChennai: '11h Air / 19 Days Sea',
    frequency: '3x Weekly Direct Loop',
    customsSla: 'EU ICS2 Pre-Arrival',
    activeCorridors: ['Chennai', 'Dubai', 'Hamburg', 'London'],
    imageUrl:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=75&fm=webp',
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    country: 'United States',
    portCode: 'USLAX',
    role: 'Trans-Pacific & Americas Gateway',
    lat: 33.7405,
    lng: -118.2719,
    transitFromChennai: '18h Air / 26 Days Sea',
    frequency: '2x Weekly Express Loop',
    customsSla: 'AMS / ISF Automated',
    activeCorridors: ['Chennai', 'Singapore', 'New York'],
    imageUrl:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=75&fm=webp',
  },
];
