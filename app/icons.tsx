// Authored icons: one 1.75px stroke, square caps, 16px grid.
const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "square" as const,
  "aria-hidden": true,
};

export const ArrowOut = () => (
  <svg {...base}>
    <path d="M5 11 11 5M6 4.5h5.5V10" />
  </svg>
);

export const ArrowDown = () => (
  <svg {...base}>
    <path d="M8 3v9M4 8.5 8 12.5l4-4M3 14.5h10" />
  </svg>
);

export const Mail = () => (
  <svg {...base}>
    <path d="M2 4h12v8H2zM2.5 4.5 8 9l5.5-4.5" />
  </svg>
);
