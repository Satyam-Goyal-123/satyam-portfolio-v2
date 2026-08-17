import type { Metadata } from 'next';
import { ThemeProvider } from '@/lib/theme';
import { SkipLink } from '@/components/a11y/SkipLink';
import './globals.css';

export const metadata: Metadata = {
  title: 'Satyam Goyal — Portfolio',
  description:
    'Student at RV University pursuing BTech Honours (AIML), full stack developer. Five distinct interactive portfolio experiences over one shared portfolio.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <SkipLink />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
