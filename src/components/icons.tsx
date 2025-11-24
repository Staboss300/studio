import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1.5em"
      height="1.5em"
      {...props}
    >
      <g fill="currentColor">
        <path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88Z" />
        <path d="M172 80H84a16 16 0 0 0-16 16v64a8 8 0 0 0 16 0v-56h36v56a8 8 0 0 0 16 0V96a16 16 0 0 0-16-16h-36V96h28a8 8 0 0 0 0-16Zm-44 96a8 8 0 0 0-8 8v8a8 8 0 0 0 16 0v-8a8 8 0 0 0-8-8Z" />
      </g>
    </svg>
  );
}
