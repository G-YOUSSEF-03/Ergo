import { useId } from "react";

type Variant = "ergo" | "mark";

interface Props {
  variant?: Variant;
  width?: number;
  height?: number;
  className?: string;
}

/** Ergo logo. `ergo` is the full mark; `mark` is the splash monogram. */
export default function Logo({ variant = "ergo", width, height, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const arm = `arm-${uid}`;
  const bead = `bead-${uid}`;
  const glow = `glow-${uid}`;

  if (variant === "mark") {
    return (
      <svg
        className={className}
        width={width ?? 110}
        height={height ?? 128}
        viewBox="20 40 180 230"
        role="img"
        aria-label="Ergo"
      >
        <path d="M 101 52 C 138 51, 179 75, 183 121 C 187 166, 154 203, 111 204 C 71 205, 42 173, 44 132 C 46 98, 67 74, 96 67 C 102 66, 105 74, 99 77 C 75 84, 57 104, 56 132 C 55 166, 79 193, 111 192 C 147 191, 174 159, 171 121 C 167 84, 134 65, 98 61 C 92 60, 93 52, 101 52 Z" />
        <path d="M 96 112 L 73 130 L 96 148 L 92 153 L 64 130 L 92 107 Z" />
        <rect x="64" y="130" width="2.5" height="44" rx="1.25" />
        <path d="M 121 103 L 127 103 L 107 159 L 101 159 Z" />
        <path d="M 132 112 L 155 130 L 132 148 L 136 153 L 164 130 L 136 107 Z" />
        <rect x="161.5" y="130" width="2.5" height="36" rx="1.25" />
        <rect x="137" y="194" width="2.5" height="58" rx="1.25" />
      </svg>
    );
  }

  const bars = (
    <>
      <rect x="62" y="44" width="20" height="152" rx="10" />
      <rect x="62" y="44" width="118" height="20" rx="10" />
      <rect x="62" y="110" width="84" height="20" rx="10" />
      <rect x="62" y="176" width="100" height="20" rx="10" />
    </>
  );

  return (
    <svg
      className={className}
      width={width ?? 26}
      height={height ?? 30}
      viewBox="46 28 162 184"
      role="img"
      aria-label="Ergo"
    >
      <defs>
        <linearGradient id={arm} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#8F8F8F" />
        </linearGradient>
        <radialGradient id={bead} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#CFCFCF" />
          <stop offset="1" stopColor="#4A4A4A" />
        </radialGradient>
        <filter id={glow} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g fill="#FFFFFF" opacity="0.28" filter={`url(#${glow})`}>
        {bars}
        <circle cx="178" cy="120" r="14" />
      </g>
      <g fill={`url(#${arm})`}>{bars}</g>
      <circle cx="178" cy="120" r="14" fill={`url(#${bead})`} />
    </svg>
  );
}
