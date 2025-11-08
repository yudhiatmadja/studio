export function SolanaIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M7 3h10v2H7z" />
      <path d="M7 19h10v2H7z" />
      <path d="M3 7v10h2V7z" />
      <path d="M19 7v10h2V7z" />
      <path d="M7 7h10v2H7z" />
      <path d="M7 15h10v2H7z" />
    </svg>
  );
}
