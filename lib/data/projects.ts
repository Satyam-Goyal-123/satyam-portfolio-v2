import type { Project } from './types';

/**
 * SINGLE shared project dataset. Every theme renders this same array —
 * no theme may define its own parallel project list.
 *
 * Content verified against the live existing portfolio during the Phase 0
 * audit (https://satyam-goyal-123.github.io/Portfolio/) and confirmed by
 * Satyam in the Phase 1 authorization prompt.
 *
 * Only `detail` fields that were actually supplied are included. Do not
 * add problem/objective/implementation/challenges/result content here
 * unless it has genuinely been provided — see Phase 1 authorization,
 * Section 7 ("Project Content Rule").
 *
 * The visible project counter (e.g. "01 / 08") must always be derived as
 * `projects.length` wherever it is rendered — never hardcoded.
 */
export const projects: Project[] = [
  {
    id: 'movie-booking-website',
    title: 'Movie Booking Website',
    date: 'December 2023',
    sortDate: '2023-12-01',
    summary: 'An interactive movie search and booking system.',
    bullets: [
      'Developed using HTML, CSS, and JavaScript',
      'Features an interactive movie search and booking system',
      'Built during SEM-1',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Open Project', href: 'https://satyam-goyal-123.github.io/MovieMagic/' }],
  },
  {
    id: 'nine-keys',
    title: '9 Keys',
    date: 'May 2024',
    sortDate: '2024-05-01',
    summary: 'An assistive keyboard concept for partially paralyzed users.',
    bullets: [
      'A keyboard for partially paralyzed users',
      'Includes a detailed research paper on the product made',
      'Built during SEM-2',
    ],
    links: [
      {
        label: 'Research Paper',
        href: 'https://satyam-goyal-123.github.io/Portfolio/assets/monochrome/EEX-final%20.pdf',
      },
    ],
  },
  {
    id: 'ieee-student-branch-website',
    title: 'IEEE Student Branch Website',
    date: 'October 2024',
    sortDate: '2024-10-01',
    summary: 'Website for the IEEE RVU Student Branch.',
    bullets: [
      'Website for IEEE RVU Student Branch',
      'Implemented custom design and event showcase',
      'Built during SEM-3',
    ],
    links: [{ label: 'Open Project', href: 'https://ieee-rvu.org.in/index.html' }],
  },
  {
    id: 'pet-care-app',
    title: 'Pet Care App',
    date: 'October 2024',
    sortDate: '2024-10-15',
    summary: 'An animal adoption platform.',
    bullets: ['Animal adoption platform', 'Built with Python and Django', 'Built during SEM-3'],
    technologies: ['Python', 'Django'],
    links: [
      {
        label: 'Project Document',
        href: 'https://satyam-goyal-123.github.io/Portfolio/assets/monochrome/Happy%20Tails.pdf',
      },
    ],
  },
  {
    id: 'health-care-app',
    title: 'Health Care App',
    date: 'November 2024',
    sortDate: '2024-11-01',
    summary: 'A healthcare-focused application interface.',
    bullets: [
      'Developed using HTML, CSS, and JavaScript',
      'Features an interactive interface',
      'Built during SEM-3',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: [
      {
        label: 'Open Project',
        href: 'https://expo.dev/accounts/onlyvalo/projects/health/builds/be5ba3d9-6ac6-4c3f-b88d-07ab8c48ff2f',
      },
    ],
  },
  {
    id: 'ieee-conference-website',
    title: 'IEEE Conference Website',
    date: 'January 2025',
    sortDate: '2025-01-01',
    summary: 'Website showcasing the IEEE Conference for the RVU student branch.',
    bullets: [
      'Showcasing IEEE Conference student branch at RVU',
      'Responsive design',
      'Built during SEM-4',
    ],
    links: [{ label: 'Open Project', href: "https://ieee-rvu.org.in/RAISQE'26/" }],
  },
  {
    id: 'z-actuell',
    title: 'Z-actuell',
    date: 'February 2025',
    sortDate: '2025-02-01',
    summary: 'A display website for a startup, presenting the company and its product.',
    bullets: [
      'Display website for a startup',
      'Gives an overview of the company and their product',
      'Built during SEM-4',
    ],
    links: [{ label: 'Open Project', href: 'https://zactuell.bossy.in/' }],
  },
  {
    id: 'nomos-legal-ai-advisor',
    title: 'Nomos — Legal AI Advisor',
    date: '2025',
    sortDate: '2025-03-01',
    summary:
      'AI-driven legal assistance with instant advice, case summaries, and complaint drafting.',
    bullets: [
      'Legal assistance with instant advice, case summaries, and complaint drafting',
      'AI-driven insights for legal professionals',
    ],
    links: [{ label: 'Open Project', href: 'https://legal-ai-advisor-mu.vercel.app/' }],
  },
];
