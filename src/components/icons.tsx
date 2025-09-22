import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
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
      <title>ComicVerse Hub Logo</title>
      <path d="M4 4v16h16" />
      <path d="M8 4v16" />
      <path d="M4 8h16" />
      <path d="m14.5 12.5 3-3 3 3" />
      <path d="m17.5 9.5 4.5 4.5" />
    </svg>
  );
}
