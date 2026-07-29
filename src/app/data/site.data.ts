import { NavItem, Region } from '../models/content.models';

/**
 * Company constants. Replace the contact placeholders with the client's
 * real details before launch (phones, emails, address, social handles).
 */
export const COMPANY = {
  name: 'My Next Ops',
  legalName: 'My Next Ops',
  tagline: 'Offshore teams that run your operations',
  domain: 'mynextops.com',
  url: 'https://www.mynextops.com',
  email: 'hello@mynextops.com',
  salesEmail: 'newbusiness@mynextops.com',
  // E.164 for links; display strings kept human-readable
  phones: [
    { region: 'UK', display: '+44 20 3286 4417', tel: '+442032864417' },
    { region: 'UAE', display: '+971 4 830 2260', tel: '+97148302260' },
    { region: 'AU', display: '+61 2 8074 5539', tel: '+61280745539' },
    { region: 'US', display: '+1 646 568 9922', tel: '+16465689922' },
  ],
  whatsapp: {
    number: '447700900112',
    message: "Hi My Next Ops — I'd like to talk about building an offshore team.",
  },
  address: {
    line1: 'Delivery Centre',
    line2: 'Prestige Tech Park, Marathahalli–Sarjapur Outer Ring Road',
    city: 'Bengaluru',
    region: 'Karnataka',
    postcode: '560103',
    country: 'India',
  },
  contactRegions:
    'Contact lines in the UK, UAE, Australia and the US · Delivery from Bengaluru, India',
  hours: 'Cover across UK, Gulf, Australia and US business hours',
  responseSla: 'We reply within one working day',
  social: [
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/mynextops' },
    { name: 'X', icon: 'x', url: 'https://x.com/mynextops' },
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/mynextops' },
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/mynextops' },
  ],
};

export const PRIMARY_CTA = { label: 'Book a Strategy Call', path: '/contact' };
export const SECONDARY_CTA = { label: 'See How It Works', path: '/', fragment: 'how-it-works' };

export const MAIN_NAV: NavItem[] = [
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Why Us', path: '/why-choose-us' },
  { label: 'About', path: '/about' },
  { label: 'Profile', path: '/profile' },
  { label: 'Contact', path: '/contact' },
];

export const FOOTER_NAV: { heading: string; links: NavItem[] }[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Recruitment', path: '/services', fragment: 'recruitment' },
      { label: 'Offshore Staffing', path: '/services', fragment: 'offshore-staffing' },
      { label: 'Virtual Assistants', path: '/services', fragment: 'virtual-assistants' },
      { label: 'Operations Management', path: '/services', fragment: 'operations-management' },
      { label: 'Back-office Support', path: '/services', fragment: 'back-office-support' },
      { label: 'Process Improvement', path: '/services', fragment: 'process-improvement' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Why Choose Us', path: '/why-choose-us' },
      { label: 'Industries', path: '/industries' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    heading: 'Who We Serve',
    links: [
      { label: 'E-commerce', path: '/industries', fragment: 'ecommerce' },
      { label: 'Accounting', path: '/industries', fragment: 'accounting' },
      { label: 'Real Estate', path: '/industries', fragment: 'real-estate' },
      { label: 'Legal', path: '/industries', fragment: 'legal' },
      { label: 'Healthcare', path: '/industries', fragment: 'healthcare' },
    ],
  },
];

export const REGIONS: Region[] = [
  { code: 'UK', name: 'United Kingdom', city: 'London' },
  { code: 'UAE', name: 'United Arab Emirates', city: 'Dubai' },
  { code: 'AU', name: 'Australia', city: 'Sydney' },
  { code: 'US', name: 'United States', city: 'New York' },
];

export const TRUST_COUNTRIES = 'Trusted by teams across the UK, UAE, Australia and the US';
