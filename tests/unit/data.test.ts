import { describe, expect, it } from 'vitest';
import { projects } from '@/lib/data/projects';
import { skills } from '@/lib/data/skills';
import { links } from '@/lib/data/links';
import { profile } from '@/lib/data/profile';

describe('shared data layer', () => {
  it('has a non-empty project list', () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it('gives every project a unique id', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every project at least one link', () => {
    for (const project of projects) {
      expect(project.links.length).toBeGreaterThan(0);
    }
  });

  it('does not fabricate detail fields — only include them when actually provided', () => {
    // Per the Phase 1 authorization content rule, no project in the current
    // dataset has verified case-study detail yet, so `detail` must be
    // absent rather than populated with placeholder text.
    for (const project of projects) {
      expect(project.detail).toBeUndefined();
    }
  });

  it('has a non-empty skills list with no invented proficiency data', () => {
    expect(skills.length).toBeGreaterThan(0);
    for (const skill of skills) {
      expect(skill).not.toHaveProperty('proficiency');
      expect(skill).not.toHaveProperty('level');
    }
  });

  it('has the four confirmed social/contact links', () => {
    const ids = links.map((l) => l.id).sort();
    expect(ids).toEqual(['email', 'github', 'instagram', 'linkedin']);
  });

  it('has a non-empty profile with the confirmed tagline', () => {
    expect(profile.name).toBe('Satyam Goyal');
    expect(profile.tagline).toContain('RV University');
  });
});
