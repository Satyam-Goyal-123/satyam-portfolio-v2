import type { Skill } from './types';

/**
 * Inventory carried over verbatim from the existing portfolio audit.
 * No proficiency levels/percentages — none exist in the source content
 * and none should be invented (see Phase 1 authorization, Section 14).
 */
export const skills: Skill[] = [
  { id: 'html5', name: 'HTML5', iconSrc: '/images/skills/html5.svg', category: 'language' },
  { id: 'css3', name: 'CSS3', iconSrc: '/images/skills/css3.svg', category: 'language' },
  {
    id: 'javascript',
    name: 'JavaScript',
    iconSrc: '/images/skills/javascript.svg',
    category: 'language',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    iconSrc: '/images/skills/typescript.svg',
    category: 'language',
  },
  { id: 'react', name: 'React', iconSrc: '/images/skills/react.svg', category: 'framework' },
  { id: 'vuejs', name: 'Vue.js', iconSrc: '/images/skills/vuejs.svg', category: 'framework' },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    iconSrc: '/images/skills/tailwind.svg',
    category: 'framework',
  },
  { id: 'firebase', name: 'Firebase', iconSrc: '/images/skills/firebase.svg', category: 'tool' },
  { id: 'appwrite', name: 'Appwrite', iconSrc: '/images/skills/appwrite.svg', category: 'tool' },
  { id: 'figma', name: 'Figma', iconSrc: '/images/skills/figma.svg', category: 'design' },
  { id: 'vscode', name: 'VS Code', iconSrc: '/images/skills/vscode.svg', category: 'tool' },
  { id: 'github', name: 'GitHub', iconSrc: '/images/skills/github.svg', category: 'tool' },
];
