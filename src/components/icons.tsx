import type { SVGProps } from 'react';

export const HerbAuraLogo = (props: SVGProps<SVGSVGElement>) => (
    <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 110 110"
    fill="none"
    {...props}
    >
    <path
        d="M55 102.5C79.8267 102.5 100 82.3267 100 57.5C100 32.6733 79.8267 12.5 55 12.5C30.1733 12.5 10 32.6733 10 57.5C10 82.3267 30.1733 102.5 55 102.5Z"
        stroke="hsl(var(--primary))"
        strokeWidth="5"
        strokeMiterlimit="10"
    />
    <path
        d="M36.25 57.5C36.25 47.25 44.5 39 54.75 39C65 39 73.25 47.25 73.25 57.5C73.25 67.75 65 76 54.75 76C44.5 76 36.25 67.75 36.25 57.5Z"
        stroke="hsl(var(--primary))"
        strokeWidth="5"
        strokeMiterlimit="10"
    />
    <path
        d="M55 39V12.5"
        stroke="hsl(var(--primary))"
        strokeWidth="5"
        strokeMiterlimit="10"
    />
    <path
        d="M55 102.5V76"
        stroke="hsl(var(--primary))"
        strokeWidth="5"
        strokeMiterlimit="10"
    />
    <path
        d="M36.25 57.5H10"
        stroke="hsl(var(--primary))"
        strokeWidth="5"
        strokeMiterlimit="10"
    />
    <path
        d="M100 57.5H73.25"
        stroke="hsl(var(--primary))"
        strokeWidth="5"
        strokeMiterlimit="10"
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
