import type { SVGProps } from 'react';

export const HerbAuraLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="100"
    height="100"
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="50" cy="50" r="48" stroke="hsl(var(--primary))" strokeWidth="4" />
    <path
      d="M50 22C43.3726 22 38 27.3726 38 34C38 40.6274 43.3726 46 50 46C56.6274 46 62 40.6274 62 34C62 27.3726 56.6274 22 50 22Z"
      fill="hsl(var(--primary))"
    />
    <path
      d="M68 58C68 52.4772 63.5228 48 58 48H42C36.4772 48 32 52.4772 32 58V78H44V62C44 60.8954 44.8954 60 46 60H54C55.1046 60 56 60.8954 56 62V78H68V58Z"
      fill="hsl(var(--primary))"
    />
    <path
      d="M32 58C32 52.4772 36.4772 48 42 48V78H32V58Z"
      fill="hsl(var(--accent))"
    />
  </svg>
);

export const BowlIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2a10 10 0 0 0-8 4.25" />
    <path d="M12 22a10 10 0 0 0 8-4.25" />
    <path d="M14.5 17a10 10 0 0 0-5 0" />
    <path d="M4.25 12a10 10 0 0 0 0 0" />
    <path d="M19.75 12a10 10 0 0 0 0 0" />
  </svg>
);

export const MandalaIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 12c0-2.3-1.2-4.4-3-5.5" />
    <path d="M12 12c2.3 0 4.4-1.2 5.5-3" />
    <path d="M12 12c0 2.3 1.2 4.4 3 5.5" />
    <path d="M12 12c-2.3 0-4.4 1.2-5.5 3" />
    <path d="M3 21c-1.1-.9-2-2.3-2-3.8C1 12 5.9 7.1 11.2 7" />
    <path d="M21 3c1.1.9 2 2.3 2 3.8C23 12 18.1 16.9 12.8 17" />
    <path d="M3 3c1.1.9 2 2.3 2 3.8C5 12 9.9 16.9 15.2 17" />
    <path d="M21 21c-1.1-.9-2-2.3-2-3.8C19 12 14.1 7.1 8.8 7" />
    <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" />
  </svg>
);
