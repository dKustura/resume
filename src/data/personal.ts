// Head-and-shoulders crop of avatar.jpeg (which the OG image still uses)
import avatar from '../assets/portrait.jpeg'
import type { Personal } from './types'

export const personal: Personal = {
  name: 'Denis Kustura',
  title: 'Senior Software Engineer',
  // ‑ is a non-breaking hyphen, so "no-code" never splits across lines
  summary:
    "AI-native senior software engineer with 7+ years of building complex web applications in React and TypeScript, plus full-stack work in Node.js and .NET. I'm currently working on an AI-enhanced no‑code platform, where I build logic editors, real-time updates and CKEditor-based rich-text authoring. Claude Code is my default tool for day-to-day work.",
  summaryHighlights: ['React and TypeScript', 'AI-enhanced no\u2011code platform', 'Claude Code'],
  location: 'Zagreb, Croatia',
  email: 'denis@codequst.com',
  linkedin: 'https://linkedin.com/in/denis-kustura',
  github: 'https://github.com/dKustura',
  avatar,
  interests: [
    'Running',
    'Road bikes',
    'Hiking',
    { label: 'Books & Audiobooks', url: 'https://whatimread.ing' },
  ],
}
