import type { ProjectEntry } from './types';

export const projects: ProjectEntry[] = [
  {
    title: 'Various static sites',
    description:
      'Sites for an event planning company and a personal bookshelf.',
    period: '2021 – Present',
    tech: ['Astro'],
  },
  {
    title: 'Codequst',
    description: 'Website for my software agency.',
    period: '2022 – Present',
    link: 'https://codequst.com',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Nutripoint',
    description:
      'App for nutritionists and their clients to track nutrition and manage plans.',
    period: '2021 – 2022',
    tech: ['React', 'Redux', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
  },
  {
    title: 'Local recreational club',
    description: 'Public website for the club, with a CMS for managing its content.',
    period: '2020 – 2021',
    tech: [
      'React',
      'Redux',
      'TypeScript',
      'Firebase',
      'Firestore',
      'Google Cloud Functions',
    ],
  },
];
