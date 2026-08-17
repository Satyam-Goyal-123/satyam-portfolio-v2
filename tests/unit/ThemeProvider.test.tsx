import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/lib/theme/ThemeProvider';
import { useTheme } from '@/lib/theme/ThemeProvider';
import { DEFAULT_THEME } from '@/lib/theme/registry';

function Probe() {
  const { activeTheme, setTheme, displayedTheme } = useTheme();
  return (
    <div>
      <span data-testid="active">{activeTheme}</span>
      <span data-testid="displayed">{displayedTheme}</span>
      <button onClick={() => setTheme('retro')}>switch to retro</button>
    </div>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults to the registered default theme', () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('active').textContent).toBe(DEFAULT_THEME);
  });

  it('switches themes on demand and persists the choice', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    await user.click(screen.getByText('switch to retro'));
    expect(screen.getByTestId('active').textContent).toBe('retro');
    expect(window.localStorage.getItem('portfolio:active-theme')).toBe('retro');
  });

  it('sets data-theme on the document root', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    await user.click(screen.getByText('switch to retro'));
    await act(async () => {});
    expect(document.documentElement.dataset.theme).toBe('retro');
  });
});
