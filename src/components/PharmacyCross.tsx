interface PharmacyCrossProps {
  className?: string;
}

export function PharmacyCross({ className = 'w-9 h-9' }: PharmacyCrossProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#0F6E57" />
      <rect
        x="16.5"
        y="8.5"
        width="7"
        height="23"
        rx="2"
        fill="#FFFFFF"
      />
      <rect
        x="8.5"
        y="16.5"
        width="23"
        height="7"
        rx="2"
        fill="#FFFFFF"
      />
      <circle cx="20" cy="20" r="2.2" fill="#0F6E57" />
    </svg>
  );
}
