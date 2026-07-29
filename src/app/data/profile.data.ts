/**
 * Profile page content — Edwin Rockson (sourced from his LinkedIn profile).
 *
 * Photo: save his headshot to
 *   src/assets/images/people/edwin-rockson.jpg
 * (the page shows a monogram avatar automatically until the file is there).
 */

export interface ProfileExperience {
  role: string;
  company: string;
  type?: string;
  period: string;
  duration?: string;
  location?: string;
  paras?: string[];
  bullets?: string[];
  skills?: string[];
}

export interface ProfileEducation {
  school: string;
  degree?: string;
  field?: string;
  years?: string;
}

export interface ProfileCert {
  name: string;
  issuer: string;
  issued?: string;
}

export interface ProfileStat {
  value: string;
  label: string;
}

export const PROFILE = {
  name: 'Edwin Rockson',
  initials: 'ER',
  verified: true,
  headline: 'Director of Operations at Baron & Cabot',
  specialties: [
    'Global Property Investment',
    'Scaling Multi-Country Operations',
    'Building India Delivery Hub',
    'Process, Performance & Automation',
  ],
  location: 'United Arab Emirates',
  currentCompany: 'Baron & Cabot',
  followers: '1,171',
  connections: '500+',
  coverQuote: { text: 'Optimism is the faith that leads to achievement.', author: 'Helen Keller' },

  role: 'Operations & Transformation Leader',
  currentLine: 'Director of Operations · Baron & Cabot',
  heroStatement:
    'I build and scale the operations behind high-growth businesses — turning fast-moving chaos into disciplined systems that deliver across the UAE, UK and India.',

  photo: 'assets/images/people/edwin-rockson.jpg',
  linkedin: 'https://www.linkedin.com/in/edwinrockson/',
  email: '', // add to enable the Message button

  // Recognisable past employers — a strong credibility strip.
  pastBrands: ['Amazon', 'Google', 'Dell Technologies', 'Synchrony', 'Genpact'],

  stats: [
    { value: '19+', label: 'Years in operations' },
    { value: '1.1K+', label: 'Followers' },
    { value: '500+', label: 'Connections' },
  ] as ProfileStat[],

  impactStats: [
    { value: '19+', label: 'Years in operations' },
    { value: '6', label: 'Global brands led at' },
    { value: '3', label: 'Markets scaled — UAE · UK · India' },
    { value: '2', label: 'Pro certifications — PMP · Lean Six Sigma' },
  ] as ProfileStat[],

  expertise: [
    { icon: 'globe-team', title: 'Global operations', text: 'Building and running operations across the UAE, UK and India.' },
    { icon: 'dashboard', title: 'Operating models', text: 'Designing how work flows end to end so growth stays clean.' },
    { icon: 'trend-up', title: 'Performance & KPIs', text: 'Data-led decisions that lift speed, quality and efficiency.' },
    { icon: 'globe', title: 'Offshore build-outs', text: 'Standing up offshore delivery hubs and teams from scratch.' },
    { icon: 'bolt', title: 'Automation', text: 'System-driven workflows that make scale sustainable.' },
    { icon: 'refresh', title: 'Transformation', text: 'Change that lands on the ground — and sticks.' },
  ],

  aboutIntro: [
    'I am an operations and transformation leader with 19+ years of experience building and scaling complex, high-performance business environments across global markets.',
    'My work focuses on turning fragmented, fast-moving operations into structured, disciplined systems that drive predictable growth. I operate at the intersection of strategy and execution, translating ambitious goals into clear processes, measurable outcomes, and consistent delivery.',
  ],
  careerBullets: [
    'Built and scaled operations across geographies, including setting up offshore delivery capabilities from scratch.',
    'Led large, distributed teams with a strong focus on accountability and performance.',
    'Designed and implemented process frameworks, SOPs, and KPI-driven operating models.',
    'Improved cycle times, service quality, and efficiency through data-led decision making.',
    'Introduced automation and system-driven workflows to enable scalable growth.',
  ],
  approach: ['Clarity over complexity', 'Ownership over activity', 'Data over intuition', 'Speed with control'],
  focusAreas: [
    'Global operations',
    'Process excellence',
    'KPI-driven performance',
    'Offshore team build-outs',
    'Automation',
    'Operational scale',
  ],

  experience: [
    {
      role: 'Operations Director',
      company: 'Baron & Cabot',
      type: 'Full-time',
      period: 'Mar 2026 – Present',
      duration: '5 mos',
      location: 'Dubai, United Arab Emirates',
      paras: [
        'Driving operational transformation and global scale across a multi-market property investment platform spanning the UAE, UK, and India.',
        'Working directly with the founder, I am responsible for translating strategy into execution by building a high-performance, data-driven operating model across sales, processing, and back-office functions.',
      ],
      bullets: [
        'Leading end-to-end operational execution across property transactions (reservation → exchange → completion), improving speed, accuracy, and client experience.',
        'Stabilising and scaling processing operations by introducing structured workflows, SOPs, and KPI-driven performance management.',
        'Building and launching the India operations hub in Hyderabad — hiring, training, and managing a high-performing offshore processing team.',
        'Reducing transaction cycle times through process optimisation and tighter stakeholder coordination (clients, solicitors, brokers).',
        'Designing scalable systems, automation, and reporting frameworks to enable predictable growth.',
        'Establishing clear accountability structures, daily operating rhythms, and performance standards across teams.',
        'Partnering with leadership on expansion strategy across new geographies, including India, the US, and Asia.',
      ],
    },
    {
      role: 'Commercial Head',
      company: 'YAY Portal',
      type: 'Full-time · On-site',
      period: 'Sep 2025 – Dec 2025',
      duration: '4 mos',
      location: 'Dubai, United Arab Emirates',
      paras: [
        "Managed the launch, growth, and end-to-end operations of the UAE's newest YAY Portal super app — strategy, execution, and continuous improvement to ensure a smooth launch and ongoing market growth.",
      ],
    },
    {
      role: 'Regional Operations Manager',
      company: 'MRE',
      type: 'Full-time',
      period: 'Oct 2022 – Sep 2025',
      duration: '3 yrs',
      location: 'Dubai, United Arab Emirates',
      skills: [
        'People Management',
        'Operations Management',
        'Data Analysis',
        'Performance Improvement',
        'Customer Service Operations',
        'Process Improvement',
        'Workflow Optimization',
      ],
    },
    {
      role: 'Manager II',
      company: 'Amazon',
      type: 'Full-time',
      period: 'Oct 2018 – Jul 2022',
      duration: '3 yrs 10 mos',
      skills: [
        'People Management',
        'Operations Management',
        'Performance Management',
        'Process Improvement',
        'Reporting & Analysis',
        'Attrition Reduction',
      ],
    },
    {
      role: 'Business Operations Lead',
      company: 'Google',
      type: 'Full-time',
      period: 'Oct 2015 – Sep 2018',
      duration: '3 yrs',
      bullets: [
        'Scaled Google Social Media and Communities Operations, optimising Google Play, Android Auto, Google Nexus, Project Fi, and Google Pay.',
        'Led cross-functional teams to pilot multiple Google support functions, driving efficiency and innovation.',
        'Implemented strategic initiatives to enhance user experience and increase operational effectiveness.',
      ],
      skills: [
        'Operations Management',
        'Data Analysis',
        'Stakeholder Management',
        'Project Management',
        'Performance Improvement',
      ],
    },
    {
      role: 'Senior Quality Specialist',
      company: 'Synchrony',
      type: 'Full-time',
      period: 'Sep 2012 – Oct 2015',
      duration: '3 yrs 2 mos',
      skills: ['Quality Assurance', 'Call Monitoring', 'Customer Service', 'Training Delivery', 'Coaching & Mentoring'],
    },
    {
      role: 'Customer Experience Coach',
      company: 'Dell Technologies',
      type: 'Full-time',
      period: 'Sep 2009 – Aug 2012',
      duration: '3 yrs',
      skills: ['E-Learning', 'Coaching & Mentoring', 'Quality Assurance', 'Training Delivery', 'Microsoft Excel'],
    },
    {
      role: 'Technical Support Specialist',
      company: 'Genpact',
      type: 'Full-time',
      period: 'Jun 2006 – May 2009',
      duration: '3 yrs',
      skills: ['Network Administration', 'Project Management', 'Virtual Private Network (VPN)', 'Information Technology'],
    },
  ] as ProfileExperience[],

  education: [
    {
      school: 'Osmania University',
      degree: 'Bachelor of Commerce',
      field: 'Commerce, Economics, Business Administration',
      years: '2006 – 2009',
    },
    {
      school: "St. Mary's Centenary Junior College",
      degree: 'Board of Intermediate Education',
      field: 'Mathematics, Physics, Chemistry',
      years: '2004 – 2006',
    },
    {
      school: "St. Joseph's High School",
      degree: 'Board of Secondary Education',
      years: '1992 – 2004',
    },
  ] as ProfileEducation[],

  certifications: [
    { name: 'Project Management Professional (PMP)', issuer: 'Project Management Institute', issued: 'Jan 2018' },
    { name: 'Lean Six Sigma Green Belt', issuer: 'Genpact', issued: 'Feb 2009' },
  ] as ProfileCert[],

  skills: [
    'Operations Management',
    'Business Transformation',
    'Business Process Improvement',
    'Operational Strategy',
    'KPI-driven Performance',
    'Data-driven Decision Making',
    'People Management',
    'Stakeholder Management',
    'Project Management',
    'Workforce Development',
    'Automation',
    'Reporting & Analysis',
    'E-commerce Optimization',
    'Management Information Systems (MIS)',
  ],

  languages: ['English'],
};
