import { Industry } from '../models/content.models';

export const INDUSTRIES: Industry[] = [
  {
    slug: 'ecommerce',
    icon: 'cart',
    name: 'E-commerce & Retail',
    outcome:
      'Keep orders, listings and customer messages moving while you focus on growth. We run the daily store work that scales badly when it is all on you.',
    roles: ['Customer support', 'Order & returns processing', 'Product listing & catalogue', 'Inventory admin'],
    image: 'assets/images/scenes/team-laptops.jpg',
  },
  {
    slug: 'accounting',
    icon: 'calculator',
    name: 'Accounting & Bookkeeping',
    outcome:
      'Clear the bookkeeping backlog and hit deadlines without hiring locally in a tight market. Trained finance staff who work inside your software and your controls.',
    roles: ['Bookkeeping', 'Accounts payable/receivable', 'Bank reconciliation', 'Payroll admin'],
    image: 'assets/images/scenes/data-analysis.jpg',
  },
  {
    slug: 'real-estate',
    icon: 'building',
    name: 'Real Estate & Property',
    outcome:
      'Answer leads faster and keep listings, viewings and paperwork on track. Support that lets your agents sell instead of doing admin.',
    roles: ['Transaction coordination', 'Listing management', 'Lead response', 'Property management admin'],
    image: 'assets/images/scenes/office-building.jpg',
  },
  {
    slug: 'legal',
    icon: 'scale',
    name: 'Legal Services',
    outcome:
      'Keep matters moving with trained paralegal and admin support that respects confidentiality. The routine work handled so fee-earners bill more of their day.',
    roles: ['Paralegal support', 'Document drafting & review', 'Case file management', 'Client intake'],
    image: 'assets/images/scenes/boardroom-meeting.jpg',
  },
  {
    slug: 'healthcare',
    icon: 'health',
    name: 'Healthcare Admin',
    outcome:
      'Reduce no-shows and clear administrative load with support built around patient privacy. Front-desk and billing work handled accurately and on time.',
    roles: ['Appointment scheduling', 'Medical billing & coding admin', 'Insurance follow-up', 'Records management'],
    image: 'assets/images/scenes/support-headset.jpg',
  },
  {
    slug: 'saas-technology',
    icon: 'rocket',
    name: 'SaaS & Technology',
    outcome:
      'Give your small team room to build by handing off support, data and operations. Flexible capacity that scales with your product, not against your runway.',
    roles: ['Customer support & success', 'QA & data operations', 'Inside sales / SDR', 'Onboarding admin'],
    image: 'assets/images/scenes/analytics-screen.jpg',
  },
  {
    slug: 'agencies',
    icon: 'megaphone',
    name: 'Marketing & Creative Agencies',
    outcome:
      'Protect your margins by moving production and reporting to a dedicated offshore team. Deliver more client work without adding senior local headcount.',
    roles: ['Campaign & reporting support', 'Content production', 'Design & creative support', 'Account admin'],
    image: 'assets/images/scenes/collaboration-whiteboard.jpg',
  },
  {
    slug: 'recruitment-firms',
    icon: 'search-users',
    name: 'Recruitment & Staffing',
    outcome:
      'Put more hours into candidate sourcing and CV formatting so your consultants stay on the phone. Back-office recruitment support that lifts your fill rate.',
    roles: ['Candidate sourcing', 'CV formatting', 'Compliance & referencing', 'Database management'],
    image: 'assets/images/scenes/team-strategy-meeting.jpg',
  },
];
