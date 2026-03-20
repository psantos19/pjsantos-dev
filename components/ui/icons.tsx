import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ExternalArrowIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.67.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.09 0-1.13.39-2.05 1.04-2.77-.11-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.06A9.25 9.25 0 0 1 12 6.93c.85 0 1.71.12 2.5.36 1.9-1.34 2.74-1.06 2.74-1.06.55 1.42.21 2.47.1 2.73.65.72 1.04 1.64 1.04 2.77 0 3.96-2.35 4.83-4.59 5.08.36.32.69.94.69 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.29 10.29 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 8.5A1.56 1.56 0 1 0 6.93 5.4a1.56 1.56 0 0 0 .01 3.1ZM5.6 9.8h2.67V18H5.6V9.8Zm4.34 0h2.56v1.12h.04c.36-.68 1.23-1.39 2.53-1.39 2.7 0 3.2 1.83 3.2 4.21V18h-2.67v-3.78c0-.9-.02-2.06-1.22-2.06-1.22 0-1.41.99-1.41 2V18H9.94V9.8Z" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 21s6-5.45 6-11a6 6 0 1 0-12 0c0 5.55 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
