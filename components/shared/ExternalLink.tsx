import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/**
 * Every outbound link (projects, social, resume, etc.) should go through
 * this component so `rel="noopener noreferrer"` is enforced in one place
 * rather than per call-site. `mailto:`/`tel:` links skip `target="_blank"`
 * since opening a new tab for those is not meaningful.
 */
export function ExternalLink({ href, children, ...rest }: ExternalLinkProps) {
  const isNavigational = href.startsWith('mailto:') || href.startsWith('tel:');

  return (
    <a
      href={href}
      target={isNavigational ? undefined : '_blank'}
      rel={isNavigational ? undefined : 'noopener noreferrer'}
      {...rest}
    >
      {children}
    </a>
  );
}
