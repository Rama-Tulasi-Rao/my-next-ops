/**
 * Shared content models — the single typed contract between the
 * data layer (src/app/data) and the presentational components.
 */

export interface NavItem {
  label: string;
  path: string;
  fragment?: string;
}

export interface Metric {
  /** Numeric target for the count-up animation (0 if non-numeric). */
  value: number;
  /** Prefix rendered before the number, e.g. "£" or "<". */
  prefix?: string;
  /** Suffix rendered after the number, e.g. "%", "+", " days". */
  suffix?: string;
  /** Optional non-animated display override (e.g. "4–6h"). */
  display?: string;
  label: string;
  decimals?: number;
}

export interface ServiceItem {
  slug: string;
  icon: string;              // icon key -> app-icon
  title: string;
  tagline: string;           // one-line outcome
  description: string;       // two-sentence formula body
  handles: string[];         // "We handle X, Y, Z"
  benefits: string[];
  image?: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  text: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  text: string;
}

export interface ComparisonRow {
  label: string;
  mno: string | boolean;
  freelancers: string | boolean;
  entity: string | boolean;
}

export interface Industry {
  slug: string;
  icon: string;
  name: string;
  outcome: string;
  roles: string[];
  image?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  photo: string;
  region: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ValueItem {
  icon: string;
  title: string;
  text: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
  bio: string;
  linkedin?: string;
}

export interface Region {
  code: string;
  name: string;
  city: string;
}

export interface SeoData {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: string;
}
