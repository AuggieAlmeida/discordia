type IconProps = React.SVGProps<SVGSVGElement>;

export function UserIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
      {...props}
    >
      <path d="M12 2a5 5 0 015 5v1a5 5 0 11-10 0V7a5 5 0 015-5zm0 12c4.97 0 9 3.134 9 7v1H3v-1c0-3.866 4.03-7 9-7z" />
    </svg>
  );
}


