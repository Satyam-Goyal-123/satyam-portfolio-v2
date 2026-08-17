import type { Profile } from './types';

/**
 * Source of truth confirmed directly by Satyam in the Phase 1 authorization
 * prompt. Do not edit ad hoc — update here only, all themes consume this.
 */
export const profile: Profile = {
  name: 'Satyam Goyal',
  tagline:
    'Student at RV University, pursuing BTech Honours with specialization of Artificial Intelligence and Machine Learning (AIML)',
  roleLabel: 'A Full Stack Developer',
  bio:
    'A highly motivated front-end developer who has crafted a series of responsive and dynamic webpages for personal and educational projects. ' +
    'With a keen interest in expanding into backend development and transitioning into a full-stack developer role, ' +
    'eager to keep acquiring knowledge in this area. Experienced in applying UI/UX design principles for both web pages and mobile applications, ' +
    'with strong proficiency in JavaScript, React, and a range of other technologies.',
  // TODO(confirm): replace with the final hosted personal photo asset.
  photoSrc: '/images/profile-placeholder.svg',
  // TODO(confirm): resume link was not confirmed in Phase 0/1 — replace with the real asset/URL before Phase 2.
  resumeHref: '#resume-pending-confirmation',
};
