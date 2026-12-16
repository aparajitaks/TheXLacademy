import { Link } from 'react-router-dom';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Props = { to: string; children: ReactNode } & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href'
>;

const EXTERNAL = /^(https?:|mailto:|tel:)/;

/**
 * Renders a router <Link> for internal paths, and a plain <a> for external
 * URLs, in-page anchors ('#…') and hash routes ('/#courses').
 */
export default function SiteLink({ to, children, ...rest }: Props) {
  if (EXTERNAL.test(to) || to.startsWith('#')) {
    return (
      <a href={to} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} {...rest}>
      {children}
    </Link>
  );
}
