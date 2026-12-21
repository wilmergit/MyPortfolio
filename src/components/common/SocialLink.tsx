import type { ReactNode } from 'react';
import { magneticProps } from '../../utils/magnetic';

function RelayArrowIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  );
}

export default function SocialLink({
  href,
  className = '',
  translate,
  children,
}: {
  href: string;
  className?: string;
  translate?: 'yes' | 'no';
  children: ReactNode;
}) {
  return (
    <a
      className={`social-link magnetic${className ? ` ${className}` : ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      translate={translate}
      {...magneticProps<HTMLAnchorElement>(0.15, 3)}
    >
      <span className="social-link-label">{children}</span>
      <span className="arrow-relay" aria-hidden="true">
        <RelayArrowIcon className="arrow-primary" />
        <RelayArrowIcon className="arrow-clone" />
      </span>
    </a>
  );
}
