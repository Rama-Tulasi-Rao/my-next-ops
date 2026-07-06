import { ServiceItem } from '../models/content.models';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'recruitment',
    icon: 'search-users',
    title: 'Recruitment',
    tagline: 'Hire the right people without the three-month search',
    description:
      'We find, screen and shortlist candidates who can actually do the job, then hand you a short list worth interviewing. You make the final call; we do the legwork that usually eats your week.',
    handles: ['Sourcing', 'Screening & skills tests', 'Background checks', 'Interview scheduling'],
    benefits: [
      'A vetted shortlist in days, not weeks',
      'Skills tested before you ever speak to them',
      'Roles from support agents to team leads',
      'You keep full control of the hiring decision',
    ],
    image: 'assets/images/scenes/team-strategy-meeting.jpg',
  },
  {
    slug: 'offshore-staffing',
    icon: 'globe-team',
    title: 'Offshore Staffing',
    tagline: 'A full-time team member for a fraction of the local cost',
    description:
      'Get a dedicated person or a whole team who work your hours, in your tools, as part of your business. We handle the hiring, payroll and local employment law so you carry none of the liability.',
    handles: ['Payroll & benefits', 'Local compliance', 'Equipment & security', 'Day-to-day management'],
    benefits: [
      'Cut fully-loaded staffing cost by 50–70%',
      'People who overlap your working day',
      'Scale from one seat to a department',
      'No employment liability on your side',
    ],
    image: 'assets/images/scenes/office-team-collaboration.jpg',
  },
  {
    slug: 'virtual-assistants',
    icon: 'headset',
    title: 'Virtual Assistants',
    tagline: 'Hand off the admin that keeps stealing your evenings',
    description:
      'Give a trained assistant your inbox, calendar, research and follow-ups, and get your time back for the work only you can do. They learn how you work and quietly keep things moving.',
    handles: ['Inbox & calendar', 'Research & reporting', 'Data entry', 'Customer follow-up'],
    benefits: [
      'Executive and general VAs',
      'Trained on your tools and process',
      'Cover for holidays and busy spells',
      'Start with a few hours, grow as you go',
    ],
    image: 'assets/images/scenes/remote-work-laptop.jpg',
  },
  {
    slug: 'operations-management',
    icon: 'dashboard',
    title: 'Operations Management',
    tagline: 'Someone senior owning the day-to-day, so you can step back',
    description:
      'We put an experienced operations lead over your offshore team to run the workflow, hit the numbers and flag problems early. You get one accountable point of contact instead of a dozen loose ends.',
    handles: ['Workflow ownership', 'SLAs & reporting', 'Quality checks', 'Team performance'],
    benefits: [
      'A named manager who owns delivery',
      'Clear SLAs and weekly reporting',
      'Problems surfaced before they cost you',
      'Less time managing, more time growing',
    ],
    image: 'assets/images/scenes/boardroom-meeting.jpg',
  },
  {
    slug: 'back-office-support',
    icon: 'layers',
    title: 'Back-office Support',
    tagline: 'The quiet work that has to be right, handled properly',
    description:
      'From data entry and order processing to bookkeeping admin and document handling, we run the tasks that keep your business ticking. Accurate, on time, and off your plate.',
    handles: ['Data & document processing', 'Order management', 'Bookkeeping admin', 'CRM upkeep'],
    benefits: [
      'Accuracy you can rely on',
      'Same-day and next-day turnaround',
      'Documented, repeatable processes',
      'Capacity that flexes with your volume',
    ],
    image: 'assets/images/scenes/data-analysis.jpg',
  },
  {
    slug: 'process-improvement',
    icon: 'trend-up',
    title: 'Process Improvement',
    tagline: 'Workflows that get faster and cheaper every quarter',
    description:
      'We map how work actually flows through your business, cut the steps that waste time, and build in checks that stop errors. The result is a back office that costs less to run each quarter, not more.',
    handles: ['Process mapping', 'Automation', 'Documentation', 'Continuous review'],
    benefits: [
      'Fewer hand-offs and re-work',
      'Automation where it pays off',
      'Written playbooks your team can follow',
      'Measurable gains, reviewed regularly',
    ],
    image: 'assets/images/scenes/analytics-screen.jpg',
  },
  {
    slug: 'operational-consulting',
    icon: 'compass',
    title: 'Operational Consulting',
    tagline: 'A clear plan for scaling your operations offshore',
    description:
      'Before you hire anyone, we help you decide what to move offshore, in what order, and how to structure it. You get a practical plan built around your business, not a slide deck.',
    handles: ['Operating model design', 'Offshore roadmap', 'Cost modelling', 'Risk & compliance review'],
    benefits: [
      'Know exactly what to move first',
      'A costed, staged plan',
      'Risk and compliance thought through',
      'Advice from people who run this daily',
    ],
    image: 'assets/images/scenes/collaboration-whiteboard.jpg',
  },
];
