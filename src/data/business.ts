export type ServiceId = 'new-construction' | 'water-heaters' | 'repipes' | 'service-repair';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  filterLabel: string;
  title: string;
  shortTagline: string;
  description: string;
  highlights: string[];
  typicalScope: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

export interface ServiceCity {
  id: string;
  name: string;
  county: string;
  corridor: string;
  driveNote: string;
  summary: string;
  commonWork: string[];
  mapX: number;
  mapY: number;
  isBase?: boolean;
}

export const BUSINESS = {
  name: 'Liberty Plumbing',
  license: 'RMPL38911',
  licenseLabel: 'Texas License RMPL38911',
  phoneDisplay: '(936) 499-6220',
  phoneHref: 'tel:+19364996220',
  email: 'libertyplumbing0008@gmail.com',
  emailHref: 'mailto:libertyplumbing0008@gmail.com',
  streetAddress: '382 Hawthorne Rd',
  cityStateZip: 'New Waverly, TX 77358',
  fullAddress: '382 Hawthorne Rd, New Waverly, TX 77358',
  motto: 'Liberty, when it begins to take root, is a plant of rapid growth.',
  mottoAuthor: 'George Washington',
  heroImage: '/src/assets/images/hero_copper_plumbing_1798581676610.jpg',
  heroImageAlt: 'Precision brushed copper plumbing manifold with solid brass ball valves mounted on concrete and oak wall',
  hours: [
    { days: 'Monday – Friday', hours: '8:00 AM – 5:00 PM', openDays: [1, 2, 3, 4, 5], startHour: 8, endHour: 17 },
    { days: 'Saturday', hours: '8:00 AM – 2:00 PM', openDays: [6], startHour: 8, endHour: 14 },
    { days: 'Sunday', hours: 'Closed', openDays: [] as number[], startHour: 0, endHour: 0 },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'new-construction',
    number: '01',
    filterLabel: 'New Builds',
    title: 'New Construction',
    shortTagline: 'Turnkey plumbing from slab to final trim-out',
    description:
      'Complete turnkey plumbing operations for custom homes and residential builds across Montgomery and Walker County. We coordinate rough-in layout, pressure testing, inspections, and finish fixtures on schedule.',
    highlights: [
      'Under-slab drain, waste, and vent rough-ins',
      'Top-out water supply and gas piping systems',
      'Code-compliant pressure testing and municipal inspections',
      'Final fixture setting, trim-out, and walk-through',
    ],
    typicalScope: 'Custom homes, barndominiums, additions & residential builds',
    image: '/src/assets/images/service_new_construction_1798581676392.jpg',
    imageAlt: 'Organized residential plumbing rough-in with PEX and copper lines routed cleanly through pine framing',
    featured: true,
  },
  {
    id: 'water-heaters',
    number: '02',
    filterLabel: 'Hot Water',
    title: 'Water Heaters',
    shortTagline: 'Diagnostics, repair, and full unit replacement',
    description:
      'Reliable repair and replacement for standard tank and tankless water heaters. We diagnose heating elements, thermostats, gas valves, and leaking tanks cleanly, then install code-ready replacements with proper expansion protection.',
    highlights: [
      'Gas and electric tank replacement',
      'Tankless water heater installation & maintenance',
      'Thermal expansion tanks and shutoff valve upgrades',
      'Safe haul-away of old units',
    ],
    typicalScope: 'No hot water, pilot/element issues, tank leaks & upgrades',
    image: '/src/assets/images/service_water_heater_1798581677992.jpg',
    imageAlt: 'Clean residential utility room with newly installed water heater, copper supply lines, and expansion tank',
    featured: false,
  },
  {
    id: 'repipes',
    number: '03',
    filterLabel: 'Repipes',
    title: 'Water System Repipes',
    shortTagline: 'Interior and exterior potable water line replacement',
    description:
      'When older galvanized, polybutylene, or pinhole-prone lines start causing pressure drops or hidden leaks, we remove aging pipes and repipe interior and exterior potable water systems with durable modern materials.',
    highlights: [
      'Whole-home PEX and copper water system upgrades',
      'Exterior main service line replacement from meter to home',
      'Dedicated shutoff valves and manifold organization',
      'Minimal drywall disturbance with clean patch-ready cuts',
    ],
    typicalScope: 'Aging homes, recurring leaks, rusty water & low pressure',
    image: '/src/assets/images/service_repipe_pex_1798581676391.jpg',
    imageAlt: 'Licensed plumber securing a brass press fitting onto copper and PEX water supply piping',
    featured: false,
  },
  {
    id: 'service-repair',
    number: '04',
    filterLabel: 'Repairs',
    title: 'Service & Repair',
    shortTagline: 'Faucets, toilets, leaks, gas lines, and inspections',
    description:
      'Day-to-day residential and commercial plumbing service handled thoroughly the first time. From persistent drips and running toilets to gas line repairs and whole-system inspections, we trace the root cause and fix it right.',
    highlights: [
      'Faucets, sinks, disposals, toilets, and bathtub valves',
      'Active leak tracking and concealed pipe repair',
      'Gas line installation, testing, and leak repair',
      'Pre-purchase and maintenance plumbing inspections',
    ],
    typicalScope: 'Same-week troubleshooting, fixture swaps & gas testing',
    image: '/src/assets/images/service_fixture_repair_1798581676756.jpg',
    imageAlt: 'Freshly installed brushed bronze kitchen faucet over a clean honed white quartz sink',
    featured: true,
  },
];

export const SERVICE_CITIES: ServiceCity[] = [
  {
    id: 'new-waverly',
    name: 'New Waverly',
    county: 'Walker County',
    corridor: 'Home Base · I-45 Corridor',
    driveNote: 'Local shop on Hawthorne Rd',
    summary:
      'Our home shop sits right on Hawthorne Road in New Waverly, giving homeowners and custom home builders quick, direct dispatch along Highway 150 and I-45.',
    commonWork: ['Custom rural builds', 'Exterior main line repipes', 'Water heater replacement'],
    mapX: 250,
    mapY: 162,
    isBase: true,
  },
  {
    id: 'huntsville',
    name: 'Huntsville',
    county: 'Walker County',
    corridor: 'North via I-45 N',
    driveNote: 'Approx. 18 min north',
    summary:
      'Regular residential and light commercial service across Huntsville—from older neighborhood repipes and gas line inspections to rental property repairs and new construction.',
    commonWork: ['Whole-home repipes', 'Leak & gas inspections', 'Fixture & toilet repair'],
    mapX: 222,
    mapY: 78,
  },
  {
    id: 'willis',
    name: 'Willis',
    county: 'Montgomery County',
    corridor: 'South via I-45 S',
    driveNote: 'Approx. 15 min south',
    summary:
      'Fast local coverage throughout Willis and the north side of Lake Conroe, supporting active subdivisions, lake-area homes, and residential remodel projects.',
    commonWork: ['New construction rough-in', 'Tank & tankless heaters', 'Faucet & shower valve repair'],
    mapX: 266,
    mapY: 236,
  },
  {
    id: 'montgomery',
    name: 'Montgomery',
    county: 'Montgomery County',
    corridor: 'Southwest via TX-105 / FM 1097',
    driveNote: 'Approx. 28 min southwest',
    summary:
      'Serving custom home builds, acreage properties, and established neighborhoods around historic Montgomery and the western shore of Lake Conroe.',
    commonWork: ['Turnkey new construction', 'Potable water line upgrades', 'Bath & kitchen fixture sets'],
    mapX: 148,
    mapY: 274,
  },
  {
    id: 'conroe',
    name: 'Conroe',
    county: 'Montgomery County',
    corridor: 'South via I-45 S',
    driveNote: 'Approx. 25 min south',
    summary:
      'Full-service plumbing across Conroe for homeowners, builders, and property managers needing straightforward estimates and licensed, code-compliant work.',
    commonWork: ['Water system repipes', 'Gas line service & testing', 'Commercial & home repairs'],
    mapX: 282,
    mapY: 314,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Direct Call or Request',
    description:
      'Call (936) 499-6220 or submit the service request form with your city and issue. You speak with a local licensed plumber, not an out-of-state call center.',
  },
  {
    number: '02',
    title: 'Honest On-Site Assessment',
    description:
      'We inspect the actual line, fixture, or water heater, walk you through the root cause in plain terms, and review your options before work begins.',
  },
  {
    number: '03',
    title: 'Code-Compliant Completion',
    description:
      'All installations and repairs meet Texas plumbing code under License RMPL38911, pressure-tested and cleaned up before we pack our tools.',
  },
];
