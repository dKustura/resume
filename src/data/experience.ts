import type { ExperienceEntry } from './types';

export const experience: ExperienceEntry[] = [
  {
    company: 'Neota Logic',
    companyUrl: 'https://neota.com',
    iconType: 'legal',
    roles: [
      {
        role: 'Senior Fullstack Engineer',
        period: 'Sep 2026 – Present',
        tech: [
          'Claude Code',
          'Claude API',
          'React',
          'TypeScript',
          'GraphQL',
          'Apollo',
          'CKEditor',
          'Scala',
          'Play Framework',
          'PostgreSQL',
        ],
        bullets: [
          {
            text: 'Moved into a full-stack role. Now building backend services in Scala and Play Framework on PostgreSQL, while still owning the core front end of the no‑code platform.',
            tech: ['Scala', 'Play Framework', 'PostgreSQL', 'React', 'TypeScript', 'GraphQL', 'Apollo'],
          },
        ],
      },
      {
        role: 'Senior Frontend Engineer',
        period: 'Sep 2022 – Aug 2026',
        tech: [
          'Claude Code',
          'Claude API',
          'React',
          'TypeScript',
          'GraphQL',
          'Apollo',
          'Tailwind CSS',
          'CKEditor',
          'Storybook',
        ],
        bullets: [
          { text: 'No-code platform that lets lawyers, accountants, compliance officers, consultants, and other non-programmers build web applications.' },
          {
            text: 'Built and maintained the core front end: theming, building blocks, logic editors, authoring utilities, real-time updates, and validation.',
            tech: ['React', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Apollo', 'Storybook'],
          },
          {
            text: 'Built rich-text editing on CKEditor, with custom interactive and dynamic components that tie document content to the business logic behind it.',
            tech: ['CKEditor', 'React', 'TypeScript'],
          },
        ],
      },
    ],
  },
  {
    company: 'Codequst',
    companyUrl: 'https://codequst.com',
    iconType: 'software',
    roles: [
      {
        role: 'Founder',
        period: 'Jul 2022 – Present',
        tech: [
          'Claude Code',
          'React',
          'TypeScript',
          'GraphQL',
          '.NET',
          'Node.js',
          'NestJS',
          'Storybook',
          'Cloudflare',
        ],
        bullets: [
          { text: 'Running my own software agency. Client work includes a real-time, web-based IDE for a no‑code platform.' },
          { text: 'Also getting a product of my own ready to launch.' },
        ],
      },
    ],
  },
  {
    company: 'heyPatient',
    companyUrl: 'https://en.heypatient.com',
    iconType: 'healthcare',
    note: 'Part-time',
    roles: [
      {
        role: 'Senior Frontend Engineer',
        period: 'Sep 2023 – Feb 2024',
        tech: [
          'React',
          'TypeScript',
          'Next.js',
          'GraphQL',
          'Sentry',
          'Storybook',
        ],
        bullets: [
          { text: 'Digital health platform that hospitals use to manage patient data and appointments.' },
          {
            text: "Led the frontend implementation of Medical ID OCR scanning on dedicated hospital terminals. Staff scan a patient's ID at the station and it's digitized in seconds, instead of someone typing the details in by hand.",
            tech: ['React', 'TypeScript', 'Next.js'],
          },
          {
            text: 'Built and improved dashboards for patients and staff, data management interfaces, and the clinical forms used in day-to-day hospital work.',
            tech: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
          },
        ],
      },
    ],
  },
  {
    company: 'Infobip',
    companyUrl: 'https://www.infobip.com',
    iconType: 'communications',
    roles: [
      {
        role: 'Fullstack Software Engineer',
        period: 'Feb 2021 – Jun 2022',
        tech: [
          'React',
          'Redux',
          'TypeScript',
          'Webpack',
          'Storybook',
          '.NET',
          'MS SQL Server',
          'Docker',
        ],
        bullets: [
          {
            text: 'Built and maintained the internal tools used to manage SMS services at Infobip, a large CPaaS company.',
            tech: ['React', 'Redux', 'TypeScript', '.NET', 'MS SQL Server'],
          },
          { text: 'Worked on routing, billing, analytics, and internal user configuration for one of the core product lines.' },
        ],
      },
    ],
  },
  {
    company: 'AVL',
    companyUrl: 'https://www.avl.com/en',
    iconType: 'automotive',
    roles: [
      {
        role: 'Fullstack Software Engineer',
        period: 'Mar 2019 – Jan 2021',
        tech: [
          'React',
          'Redux',
          'TypeScript',
          'Cypress',
          'Material UI',
          'Storybook',
          '.NET',
          'MySQL',
        ],
        bullets: [
          {
            text: 'Built web applications for automotive OEMs, including Ford and Daimler/Mercedes-Benz.',
            tech: ['React', 'Redux', 'TypeScript', 'Material UI', '.NET', 'MySQL'],
          },
          { text: 'Projects included vehicle and parts management systems, manufacturing pipeline tools, and related internal platforms.' },
        ],
      },
    ],
  },
  {
    company: 'Ericsson Nikola Tesla',
    companyUrl: 'https://ericssonnikolatesla.com',
    iconType: 'cloud',
    roles: [
      {
        role: 'Fullstack Software Engineer',
        period: 'Jul 2017 – Dec 2017',
        tech: ['JavaScript', 'D3.js', 'Node.js', 'Storybook'],
      },
    ],
  },
];
