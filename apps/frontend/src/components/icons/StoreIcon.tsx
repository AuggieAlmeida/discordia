type IconProps = React.SVGProps<SVGSVGElement>;

export function StoreIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
      {...props}
    >
      <path d="M4 3h16l2 5v2a3 3 0 01-3 3v7a1 1 0 01-1 1h-5v-6h-2v6H6a1 1 0 01-1-1v-7a3 3 0 01-3-3V8l2-5zm2.236 7.148A1.992 1.992 0 018 12c.858 0 1.582-.543 1.87-1.304.288.761 1.012 1.304 1.87 1.304.858 0 1.582-.543 1.87-1.304.288.761 1.012 1.304 1.87 1.304.858 0 1.582-.543 1.87-1.304.288.761 1.012 1.304 1.87 1.304a2 2 0 001.992-1.852L18.764 5H5.236l-1.648 4.296a2 2 0 001.992 1.852z" />
    </svg>
  );
}


