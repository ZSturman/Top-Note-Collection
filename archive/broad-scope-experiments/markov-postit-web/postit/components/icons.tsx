type IconProps = React.HTMLAttributes<SVGElement>;

export const Icons = {
  logo: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-github"
    >
      <path d="M12 2C6.75 2 2 6.75 2 12c0 4.5 3 8.25 7.5" />
      <path d="M2 12c0 4.5 3 8.25 7.5 9" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  twitter: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-twitter"
    >
      <path d="M23 3a10 10 0 0 1-2.8 2.2 4.9 4.9 0 0 0-7.1-.2 5 5 0 0 0 1.4 6.8 5 5 0 0 1-2.2-.6 5 5 0 0 0 4 4.9 5 5 0 0 1-2 .1 5 5 0 0 0 4.7 3.5 10 10 0 0 1-6.2 2.1 10 10 0 0 1-1.2-.1 14 14 0 0 0 7.6 2.2c9.4 0 14.6-7.8 14.6-14.6 0-.2 0-.5 0-.7a10 10 0 0 0 2.5-2.5" />
    </svg>
  ),
  linkedin: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-linkedin"
    >
      <path d="M4 4h16v16H4z" />
      <path d="M9 15v-4a2 2 0 0 1 2-2h2" />
      <circle cx="10" cy="10" r="2" />
    </svg>
  ),
  github: (props: IconProps) => (
    <svg height="23" width="23" viewBox="0 0 1200 1227" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="10" cy="10" r="2" fill="red"/>
    </svg>
  ),
  external: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-external-link"
    >
      <path d="M9 3h9a2 2 0 0 1 2 2v9m-1-5l5 5m0-10l-5 5" />
    </svg>
  ),
  chevronDown: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-chevron-down"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  chevronUp: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-chevron-up"
    >
      <path d="M18 15l-6-6-6 6" />
    </svg>
  ),
  menu: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-menu"
    >
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  ),
  x: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-x"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  ),
};
