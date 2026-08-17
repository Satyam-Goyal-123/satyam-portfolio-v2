import type { LinkItem } from './types';

/**
 * Confirmed directly by Satyam in the Phase 1 authorization prompt.
 * This resolves the LinkedIn URL discrepancy flagged in the Phase 0 report:
 * the confirmed value is https://www.linkedin.com/in/satyam-g18/
 */
export const links: LinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/satyam-g18/',
    icon: 'linkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Satyam-Goyal-123',
    icon: 'github',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/satyam.g18/',
    icon: 'instagram',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:satyamgoyal212@gmail.com',
    icon: 'email',
  },
];
