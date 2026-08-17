import { describe, expect, it } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useProjectNavigation } from '@/lib/hooks/useProjectNavigation';
import type { Project } from '@/lib/data/types';

function makeProjects(count: number): Project[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `project-${i}`,
    title: `Project ${i}`,
    date: '2025',
    sortDate: '2025-01-01',
    summary: 'Summary',
    bullets: [],
    links: [],
  }));
}

describe('useProjectNavigation', () => {
  it('derives total from the array length, never a hardcoded number', () => {
    const { result } = renderHook(() => useProjectNavigation(makeProjects(8)));
    expect(result.current.total).toBe(8);

    const { result: resultNine } = renderHook(() => useProjectNavigation(makeProjects(9)));
    expect(resultNine.current.total).toBe(9);
  });

  it('starts at position 1 of total', () => {
    const { result } = renderHook(() => useProjectNavigation(makeProjects(5)));
    expect(result.current.position).toBe(1);
    expect(result.current.isFirst).toBe(true);
    expect(result.current.isLast).toBe(false);
  });

  it('advances and retreats without going out of bounds', () => {
    const { result } = renderHook(() => useProjectNavigation(makeProjects(3)));

    act(() => result.current.prev()); // already first, should clamp
    expect(result.current.position).toBe(1);

    act(() => result.current.next());
    act(() => result.current.next());
    expect(result.current.position).toBe(3);
    expect(result.current.isLast).toBe(true);

    act(() => result.current.next()); // already last, should clamp
    expect(result.current.position).toBe(3);
  });

  it('goTo jumps directly to a clamped index', () => {
    const { result } = renderHook(() => useProjectNavigation(makeProjects(8)));
    act(() => result.current.goTo(4));
    expect(result.current.position).toBe(5);

    act(() => result.current.goTo(999));
    expect(result.current.position).toBe(8);
  });
});
