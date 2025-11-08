export function EthereumIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M12 2 4 12l8 10 8-10z" />
      <path d="m4 12 8-2 8 2" />
      <path d="M12 2v20" />
    </svg>
  );
}
