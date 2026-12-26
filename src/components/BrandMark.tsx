export function BrandMark({
  className = "h-9 w-9",
  variant = "dark",
  idSuffix = "main",
}: {
  className?: string;
  variant?: "dark" | "light";
  idSuffix?: string;
}) {
  const lightGradId = `aipayaALight-${idSuffix}`;
  const darkGradId = `aipayaADark-${idSuffix}`;

  if (variant === "light") {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={lightGradId} x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="55%" stopColor="#3B6BFF" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <path
          d="M17.2 7.5C18.3 5.2 21.7 5.2 22.8 7.5L33.5 30.2C34.4 32.1 33 34.3 30.9 34.3H25.7C24.5 34.3 23.4 33.6 22.9 32.5L20 26.2L17.1 32.5C16.6 33.6 15.5 34.3 14.3 34.3H9.1C7 34.3 5.6 32.1 6.5 30.2L17.2 7.5Z"
          fill={`url(#${lightGradId})`}
        />
        <path d="M20 15.2L23.1 22.2H16.9L20 15.2Z" fill="#0B1126" fillOpacity="0.9" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={darkGradId} x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B6BFF" />
          <stop offset="55%" stopColor="#2447F9" />
          <stop offset="100%" stopColor="#1329A8" />
        </linearGradient>
      </defs>
      <path
        d="M17.2 7.5C18.3 5.2 21.7 5.2 22.8 7.5L33.5 30.2C34.4 32.1 33 34.3 30.9 34.3H25.7C24.5 34.3 23.4 33.6 22.9 32.5L20 26.2L17.1 32.5C16.6 33.6 15.5 34.3 14.3 34.3H9.1C7 34.3 5.6 32.1 6.5 30.2L17.2 7.5Z"
        fill={`url(#${darkGradId})`}
      />
      <path d="M20 15.4L23.2 22.6H16.8L20 15.4Z" fill="#FAF7F2" />
      <path d="M15.8 25.8H21.2L19.4 29.5H13.9L15.8 25.8Z" fill="#FAF7F2" fillOpacity="0.92" />
    </svg>
  );
}
