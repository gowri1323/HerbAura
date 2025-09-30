import type { SVGProps } from 'react';

export const HerbAuraLogo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      {...props}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="50%" style={{ stopColor: 'hsl(var(--primary))' }} />
          <stop offset="50%" style={{ stopColor: 'hsl(var(--accent))' }} />
        </linearGradient>
      </defs>

      {/* <!-- Outer Circle --> */}
      <circle cx="100" cy="100" r="85" fill="none" stroke="hsl(var(--primary))" strokeWidth="10" />

      {/* <!-- Abstract Figure --> */}
      <path 
        d="M100, 45 a12,12 0 1,1 0,0.01z" 
        fill="hsl(var(--primary))" 
      />
      <path 
        d="M100 55 C 70 80, 70 120, 100 155" 
        fill="none" 
        stroke="hsl(var(--primary))" 
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path 
        d="M100 55 C 130 80, 130 120, 100 155" 
        fill="none" 
        stroke="#32a852"
        strokeWidth="20"
        strokeLinecap="round"
      />
      
      {/* <!-- Leaves --> */}
      <g fill="#32a852">
        {/* <!-- Left Side --> */}
        <circle cx="78" cy="70" r="6" />
        <circle cx="65" cy="85" r="6" />
        <circle cx="72" cy="100" r="6" />
        <circle cx="60" cy="115" r="6" />

        {/* <!-- Right Side --> */}
        <circle cx="122" cy="70" r="6" />
        <circle cx="135" cy="85" r="6" />
        <circle cx="128" cy="100" r="6" />
        <circle cx="140" cy="115" r="6" />
      </g>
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
