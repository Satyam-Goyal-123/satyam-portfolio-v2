'use client';

import { useCallback, useMemo, useState } from 'react';
import type { Project } from '@/lib/data/types';

export interface ProjectNavigation {
  projects: Project[];
  currentIndex: number;
  currentProject: Project | undefined;
  /** Always `projects.length` — never hardcode a project count in a theme. */
  total: number;
  /** 1-based position for display, e.g. the "01" in "01 / 08". */
  position: number;
  isFirst: boolean;
  isLast: boolean;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
}

/**
 * Shared current-project navigation state, reused by every theme's project
 * UI (Monochrome's scroll story, Futuristic's orbital system, Retro's
 * side-by-side viewer, etc.) so the "01 / TOTAL" counting logic exists in
 * exactly one place.
 */
export function useProjectNavigation(projects: Project[]): ProjectNavigation {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = projects.length;

  const clampIndex = useCallback(
    (index: number) => Math.min(Math.max(index, 0), Math.max(total - 1, 0)),
    [total],
  );

  const goTo = useCallback((index: number) => setCurrentIndex(clampIndex(index)), [clampIndex]);

  const next = useCallback(() => setCurrentIndex((i) => clampIndex(i + 1)), [clampIndex]);
  const prev = useCallback(() => setCurrentIndex((i) => clampIndex(i - 1)), [clampIndex]);

  return useMemo(
    () => ({
      projects,
      currentIndex,
      currentProject: projects[currentIndex],
      total,
      position: currentIndex + 1,
      isFirst: currentIndex === 0,
      isLast: currentIndex === total - 1,
      next,
      prev,
      goTo,
    }),
    [projects, currentIndex, total, next, prev, goTo],
  );
}
