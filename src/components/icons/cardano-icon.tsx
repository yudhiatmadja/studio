export function CardanoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 15-2-2" />
      <path d="m15 15-2-2" />
      <path d="m12 18-3-3" />
      <path d="m12 6 3 3" />
      <path d="m9 9 2-2" />
      <path d="m15 9 2-2" />
      <path d="m6 12 2 2" />
      <path d="m18 12-2 2" />
    </svg>
  );
}
