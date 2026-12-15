import type { IconName } from "@/types";

const ICON_PATHS: Record<IconName, string> = {
  pause: "M8 5v14M16 5v14",
  print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 13h12v8H6zM17 10.5h1",
  keys: "M21 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 12 3 21M5 19l3 3M8 16l2 2M16 8h.1",
  checklist: "M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6",
  star: "M12 2l3 6.4 7 .9-5 5 1.2 7-6.2-3.4-6.2 3.4L7 14.3l-5-5 7-.9Z",
  mobile: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM10 5h4M11 19h2",
  chat: "M4 3h16q2 0 2 2v11q0 2-2 2H9l-6 4v-4q-1 0-1-2V5q0-2 2-2ZM7 9h10M7 13h6",
  qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v3M14 21h3m4-1v1",
  image:
    "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 5M9 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
  spark: "M10 3l2.4 7L19 12l-6.6 2.2L10 21l-2.2-6.8L1 12l6.8-2ZM19 2v5M16.5 4.5h5M20 17v4M18 19h4",
  filter: "M3 6h7m4 0h7M3 12h2m4 0h12M3 18h10m4 0h4M10 4h4v4h-4zM5 10h4v4H5zM13 16h4v4h-4z",
  sync: "M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  happy: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM8 9h.2M16 9h.2M8 14q4 5 8 0",
  sad: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM8 9h.2M16 9h.2M8 17q4-5 8 0",
  zoom: "M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5M10.5 7v6M7.5 10h6",
  down: "M5 9l7 7 7-7",
  menu: "M3 6h18M3 12h18M3 18h18",
  x: "M5 5l14 14M5 19 19 5",
  phone:
    "M6 3H4a2 2 0 0 0-2 2 18 18 0 0 0 17 17c1 0 2-1 2-2v-3c0-1-1-2-2-2l-3-1-2 2a15 15 0 0 1-6-6l2-2-1-3c0-1-1-2-3-2Z",
  play: "M7 4a1 1 0 0 1 1 0l12 7a1 1 0 0 1 0 2L8 20a1 1 0 0 1-1.5-.9V5q0-.6.5-1Z",
  search: "M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",
  car: "M4 10l2.2-5h11.6l2.2 5M3 17h18v-5l-2-2H5l-2 2zM5 17v2M19 17v2M6 13h2M16 13h2",
  site: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 9h20M6 6.5h.1M9 6.5h.1M8 9v11",
  people:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M22 21v-2a4 4 0 0 0-3-4M16 3a4 4 0 0 1 0 8",
  deals: "M5 4h15v16H5a2 2 0 0 1-2-2V6q0-2 2-2ZM4 8h16M15 12h6v4h-6a2 2 0 0 1 0-4Z",
  meg: "M3 10h4l13-6v16L7 14H3a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1M7 10v4l2 7H5l-2-7",
  chart: "M4 20V4M4 20h17M9 16v-5M14 16V6M19 16V9",
  file: "M14 2H5v20h14V7l-5-5v5h5M9 12h6M9 16h6",
  scan: "M3 7V3h4M17 3h4v4M3 17v4h4M17 21h4v-4M7 8v8M10 8v8M14 8v8M17 8v8",
  cal: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M8 15l3 3 5-5",
  tick: "M5 12l5 5L20 6",
  folder: "M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2",
};

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = "" }: IconProps) {
  return (
    <svg
      className={`ico w-[1.25em] h-[1.25em] inline-flex items-center justify-center flex-none align-middle ${className}`}
      viewBox="0 0 24 24"
      fill={name === "play" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

export function MapleLeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="23"
      height="23"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="m32 1 5.5 12 6.2-3.4-3.3 20L50 19l1.7 6.8 10-2.1-3.5 11.1 5 1.9L46 50l1.5 5.2-14.2-2 .5 10h-3.6l.5-10-14.2 2L18 50 .8 36.7l5-1.9-3.5-11.1 10 2.1L14 19l9.6 10.6-3.3-20 6.2 3.4Z" />
    </svg>
  );
}

export function MetaLogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="42"
      height="30"
      viewBox="0 0 44 30"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="4.6"
        d="M22 13C17.4 6 15 3 11.4 3 5 3 2.5 15 2.5 20.6c0 4 2.3 6.1 5.6 6.1 4.5 0 7.8-5.4 12.5-12.4C25 7.6 28.4 3 32.5 3c5.5 0 9 10 9 17.2 0 4-2 6.5-5.6 6.5-5.2 0-8.4-6.1-13.9-13.7Z"
      />
    </svg>
  );
}

export function AppleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.1 12.6c0-2 1-3.5 2.9-4.6-1.1-1.6-2.9-2.4-5-2.4-1.7 0-3.1 1-4 1-1 0-2.2-1-3.8-1C3.7 5.6 1 8.7 1 13c0 2.7 1 5.5 2.4 7.5 1.2 1.7 2.2 2.8 3.6 2.8 1.3 0 2.4-1 4.2-1s2.8 1 4.3 1c1.6 0 2.6-1.1 3.7-2.8.8-1.1 1.4-2.3 1.8-3.5-2.5-1-3.9-2.5-3.9-4.4ZM16 .2c-2.8.1-5.4 2.6-5.2 5.1C13.8 5.4 16 3.1 16 .2Z" />
    </svg>
  );
}

export function GooglePlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 26 28" aria-hidden="true" className={className}>
      <path fill="#4dc4f5" d="M2 1v26l13-13z" />
      <path fill="#54d489" d="M2 1c1-1 2-1 3 0l14 8-4 5z" />
      <path fill="#ff565a" d="M2 27c1 1 2 1 3 0l14-8-4-5z" />
      <path fill="#ffcb44" d="m15 14 4-5 6 3.5q2 1.5 0 3L19 19Z" />
    </svg>
  );
}

export function RacerCarSvg({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 112 44"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="56" cy="39" rx="51" ry="2" fill="#506682" opacity=".19" />
      <path d="M4 19l22-5 10-5q5-2 16-2h8q8 1 23 11l17 3q8 2 9 8v5l-6 1H9l-6-3V21z" fill="#172535" />
      <path d="M5 20l20-4q16-8 22-8h11q8 0 24 11l18 3q5 1 7 5l-3 5H9l-5-3z" fill="#566678" />
      <path d="M25 17l13-6q5-2 13-2h6q8 0 22 10L25 18z" fill="#0e1b2c" />
      <path d="M51 10h6q6 0 17 8l-21-1zM31 16q11-6 18-6v7z" fill="#cee6f4" />
      <path d="M34 24l62-2-20 7-39 2z" fill="#304152" />
      <path d="M4 21l12 1-2 3-10-1z" fill="#ff533d" />
      <path d="M94 23l10 1 3 3-10-1z" fill="#fff" />
      <path d="M7 28h99M24 20l50 1" stroke="#fcffff" opacity=".3" />
      <path d="M49 18v5l1 7m27-11-1 10" stroke="#263547" strokeWidth=".85" />
      <rect x="53" y="21" width="6" height="1.2" rx=".6" fill="#172535" />
      <g transform="translate(24 32)">
        <circle r="8" fill="#141c28" />
        <circle r="5" fill="#a5b4c4" />
        <circle r="3.2" fill="#303f4e" />
        <path d="M0-4v8m-3.5-6 7 4m-7 0 7-4" stroke="#ecf1f6" strokeWidth=".85" />
      </g>
      <g transform="translate(87 32)">
        <circle r="8" fill="#141c28" />
        <circle r="5" fill="#a5b4c4" />
        <circle r="3.2" fill="#303f4e" />
        <path d="M0-4v8m-3.5-6 7 4m-7 0 7-4" stroke="#ecf1f6" strokeWidth=".85" />
      </g>
    </svg>
  );
}
