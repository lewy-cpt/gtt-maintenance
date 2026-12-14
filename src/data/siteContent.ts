export type ServiceCategory = 'all' | 'coordination' | 'inspections' | 'procurement';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ServiceCategory, 'all'>;
  iconName:
    | 'clipboard-check'
    | 'hammer'
    | 'search-check'
    | 'hard-hat'
    | 'file-spreadsheet'
    | 'calendar-clock'
    | 'check-square'
    | 'users';
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface ClientSegment {
  id: string;
  title: string;
  description: string;
  iconName: 'building-2' | 'briefcase' | 'key-round' | 'factory';
}

export interface ApproachStep {
  step: number;
  code: string;
  title: string;
  summary: string;
  focus: string;
}

export const SITE_INFO = {
  name: 'Glynis Krull',
  subtitle: 'Freelance Maintenance & Special Projects',
  tagline: 'Independent | Flexible | Professional',
  heroSummary:
    'Professional project coordination and property support for building owners, trustees, property managers and businesses.',
  phoneDisplay: '067 567 0541',
  phoneHref: 'tel:+27675670541',
  email: 'glynis@gtt.capetown',
  emailHref: 'mailto:glynis@gtt.capetown',
  location: 'Cape Town, Western Cape',
  locationDot: 'Cape Town • Western Cape',
} as const;

export const OVERVIEW_COPY = {
  heading: 'Professional Property & Project Support',
  paragraphs: [
    'Glynis Krull provides independent freelance support for maintenance requirements, building projects and special projects. With experience in sectional title property management, facilities coordination, budgets, contractors, inspections, reporting and stakeholder liaison, the service is designed to give property teams practical support without the need for a permanent additional employee.',
    'The focus is on keeping projects organised, communication clear, contractors accountable and property-related work moving from initial requirement through to completion.',
  ],
} as const;

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'coordination', label: 'Projects & Contractors' },
  { id: 'inspections', label: 'Inspections & Handover' },
  { id: 'procurement', label: 'Procurement & Admin' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'maintenance-coordination',
    title: 'Maintenance Project Coordination',
    description:
      'Coordinate maintenance requirements from assessment and quotations through scheduling, contractor liaison and completion.',
    category: 'coordination',
    iconName: 'clipboard-check',
  },
  {
    id: 'special-projects',
    title: 'Special Projects',
    description:
      'Provide practical project support for upgrades, repairs, refurbishments, common-area improvements and other once-off requirements.',
    category: 'coordination',
    iconName: 'hammer',
  },
  {
    id: 'property-inspections',
    title: 'Property Inspections',
    description:
      'Conduct site inspections, identify issues, document findings and provide clear reports and recommended actions.',
    category: 'inspections',
    iconName: 'search-check',
  },
  {
    id: 'contractor-coordination',
    title: 'Contractor Coordination',
    description:
      'Obtain and compare quotations, coordinate access and work schedules, follow up contractors and monitor progress.',
    category: 'coordination',
    iconName: 'hard-hat',
  },
  {
    id: 'quotes-procurement',
    title: 'Quotes & Procurement Support',
    description:
      'Assist with sourcing suppliers, requesting quotations, comparing options and coordinating approved work orders.',
    category: 'procurement',
    iconName: 'file-spreadsheet',
  },
  {
    id: 'preventative-maintenance',
    title: 'Preventative Maintenance',
    description:
      'Help identify recurring maintenance needs and establish practical maintenance schedules before small issues become expensive problems.',
    category: 'inspections',
    iconName: 'calendar-clock',
  },
  {
    id: 'snagging-handover',
    title: 'Snagging & Handover Support',
    description:
      'Record outstanding work, follow up contractors and assist with practical close-out and handover processes.',
    category: 'inspections',
    iconName: 'check-square',
  },
  {
    id: 'trustee-pm-support',
    title: 'Trustee & Property Manager Support',
    description:
      'Provide an independent extra pair of hands for projects, reports, meetings, follow-ups and maintenance administration.',
    category: 'procurement',
    iconName: 'users',
  },
];

export const FREELANCE_BENEFITS: BenefitItem[] = [
  {
    id: 'flexible',
    title: 'Flexible',
    description:
      'Bring in professional support when you need it — for a single project, a defined period or ongoing maintenance coordination.',
  },
  {
    id: 'cost-effective',
    title: 'Cost-effective',
    description:
      'Access experienced support without committing to a permanent additional position.',
  },
  {
    id: 'independent',
    title: 'Independent',
    description:
      'An objective approach to project coordination, contractor follow-up and reporting.',
  },
  {
    id: 'practical',
    title: 'Practical',
    description:
      'Focused on getting work organised, communicated, followed up and completed.',
  },
  {
    id: 'professional',
    title: 'Professional',
    description:
      'Clear reporting and communication with trustees, owners, property managers, contractors and suppliers.',
  },
];

export const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    id: 'body-corporate',
    title: 'Body Corporate & Trustees',
    description:
      'Maintenance projects, inspections, quotations, contractor coordination and project reporting.',
    iconName: 'building-2',
  },
  {
    id: 'property-management',
    title: 'Property Management Companies',
    description:
      'Flexible additional capacity for maintenance and special projects across managed properties.',
    iconName: 'briefcase',
  },
  {
    id: 'building-owners',
    title: 'Building Owners & Landlords',
    description:
      'Independent oversight and practical coordination of property maintenance and improvements.',
    iconName: 'key-round',
  },
  {
    id: 'businesses-facilities',
    title: 'Businesses & Facilities Teams',
    description:
      'Support with once-off projects, repairs, upgrades, contractors and preventative maintenance.',
    iconName: 'factory',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: 1,
    code: '01',
    title: 'Assess',
    summary: 'Understand the requirement and inspect the property or project.',
    focus: 'Site walkthroughs, issue identification, and clear scope discovery.',
  },
  {
    step: 2,
    code: '02',
    title: 'Plan',
    summary: 'Define the scope, obtain quotations and establish practical next steps.',
    focus: 'Supplier sourcing, comparable quotes, and realistic scheduling.',
  },
  {
    step: 3,
    code: '03',
    title: 'Coordinate',
    summary: 'Manage communication, access, contractors, suppliers and timelines.',
    focus: 'Aligned building access, work orders, and clear stakeholder updates.',
  },
  {
    step: 4,
    code: '04',
    title: 'Monitor',
    summary: 'Follow up progress, identify outstanding items and keep stakeholders informed.',
    focus: 'Accountability on site, proactive follow-through, and milestone reporting.',
  },
  {
    step: 5,
    code: '05',
    title: 'Close Out',
    summary: 'Confirm completion, address snags and provide final feedback/reporting.',
    focus: 'Snag resolution, practical handover, and complete close-out records.',
  },
];

export const EXPERIENCE_COPY = {
  heading: 'Experience You Can Rely On',
  paragraphs: [
    'Experience in property portfolio management and sectional title environments brings an understanding of the practical relationship between buildings, budgets, trustees, owners, contractors, compliance requirements and day-to-day property operations.',
    'This means maintenance projects are approached not only from a contractor perspective, but with an understanding of the wider property environment and the importance of clear communication, accountability and proper follow-through.',
  ],
  pillars: [
    'Sectional Title & Portfolio Management',
    'Budgets, Quotes & Compliance Awareness',
    'Clear Stakeholder & Trustee Reporting',
    'Contractor Accountability & Follow-Through',
  ],
} as const;

export const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#why-freelance', label: 'Why Freelance' },
  { href: '#who-we-support', label: 'Who We Support' },
  { href: '#approach', label: 'Approach' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const;
