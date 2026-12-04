import avatar from '../assets/avatar.jpeg'
import type { Personal } from './types'

export const personal: Personal = {
  name: 'Denis Kustura',
  title: 'Senior Software Engineer',
  // ‑ is a non-breaking hyphen, so "no-code" never splits across lines
  summary:
    'AI-native senior software engineer with 7+ years building complex web applications in React and TypeScript, with full-stack experience in Node.js and .NET. Currently building an AI-enhanced no‑code platform — logic editors, real-time updates and CKEditor-based rich-text authoring — and working AI-first day to day with Claude Code.',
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
