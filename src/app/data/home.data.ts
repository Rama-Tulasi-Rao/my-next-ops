import { ComparisonRow, FeatureItem, Metric, ProcessStep } from '../models/content.models';

/** Headline proof numbers — treated as the site's visual system. */
export const TRUST_METRICS: Metric[] = [
  { value: 60, suffix: '%', label: 'Lower staffing cost than a local hire' },
  { value: 21, prefix: '<', suffix: ' days', label: 'Average time to place a vetted hire' },
  { value: 0, display: '4–6h', label: 'Daily overlap with your working hours' },
  { value: 95, suffix: '%', label: 'Of clients renew after the first term' },
];

/** Secondary stats used on Why-Us / About. */
export const SECONDARY_METRICS: Metric[] = [
  { value: 30, suffix: '-day', label: 'Rolling contracts — no long lock-in' },
  { value: 1, prefix: '1 of ', suffix: '', display: '1 in 20', label: 'Applicants pass our screening' },
  { value: 24, suffix: 'h', label: 'Response on every support request' },
  { value: 0, display: 'Free', label: 'Replacement of a bad-fit hire in 30 days' },
];

/** Four differentiators — shown before service detail. */
export const WHY_FEATURES: FeatureItem[] = [
  {
    icon: 'team-managed',
    title: 'One managed team, not a marketplace',
    text: 'You get a dedicated team we recruit, train and manage — not a stream of strangers you have to vet yourself.',
  },
  {
    icon: 'control',
    title: 'You keep the work, we run the people',
    text: 'Your processes, your tools, your standards. We handle hiring, payroll and the day-to-day so you can just review the output.',
  },
  {
    icon: 'clock-fast',
    title: 'Speed without the 90-day slog',
    text: 'Skip the drawn-out local hiring cycle. Most roles are shortlisted in days and productive inside a month.',
  },
  {
    icon: 'handshake',
    title: 'Founder-led and accountable',
    text: 'The person who wins your business is the one who runs your account. You can call them by name.',
  },
];

/** How it works — a real four-step sequence. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Scope the work',
    text: 'We talk through what you need done, the tools involved and what good looks like. You get a clear plan and a cost, not a sales pitch.',
  },
  {
    step: '02',
    title: 'Vet and shortlist',
    text: 'We source, test and background-check candidates, then send you a short list with results attached — only people worth your time.',
  },
  {
    step: '03',
    title: 'You interview and choose',
    text: 'Meet the shortlist and pick who fits. You make the call; we handle the contracts, onboarding and equipment.',
  },
  {
    step: '04',
    title: 'We manage and improve',
    text: 'Your team gets to work with a manager owning delivery, weekly reporting, and a standing plan to make the work faster over time.',
  },
];

/** Contact "what happens next" — reuses the process pattern. */
export const ENGAGEMENT_STEPS: ProcessStep[] = [
  { step: '01', title: 'A short call', text: 'Fifteen minutes to understand your operation and where the pressure is. No obligation, no hard sell.' },
  { step: '02', title: 'A shortlist', text: 'We come back with vetted candidates and a costed plan tailored to the roles you need.' },
  { step: '03', title: 'You interview', text: 'Meet the people, choose your team, and we handle everything from contract to first day.' },
];

/** Three ways to run offshore ops — reframes price as risk. */
export const COMPARISON_COLUMNS = ['My Next Ops', 'DIY freelancers', 'Own subsidiary'];
export const COMPARISON_ROWS: ComparisonRow[] = [
  { label: 'Time to get started', mno: 'Days', freelancers: 'Days', entity: '3–6 months' },
  { label: 'Seniority & quality control', mno: true, freelancers: false, entity: true },
  { label: 'Day-to-day management', mno: 'We handle it', freelancers: 'You do', entity: 'You hire for it' },
  { label: 'Compliance & IP protection', mno: true, freelancers: false, entity: true },
  { label: 'Replace a bad-fit hire', mno: 'Free in 30 days', freelancers: 'Start over', entity: 'Redundancy process' },
  { label: 'Exit terms', mno: '30-day rolling', freelancers: 'Per gig', entity: 'Legal wind-down' },
  { label: 'Upfront cost & risk', mno: 'Low', freelancers: 'Low', entity: 'High' },
];
