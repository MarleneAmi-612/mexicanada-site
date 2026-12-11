import React from 'react';

interface TalaveraBorderProps {
  variant?: 'divider' | 'thin' | 'ornate';
  className?: string;
}

/**
 * Fine geometric Talavera poblana border ("cenefa") rendered with crisp SVG tile patterns
 * in cobalt blue (#163a96), terracotta red (#a6160b), and warm border sand (#E5D0B4).
 */
export const TalaveraBorder: React.FC<TalaveraBorderProps> = ({
  variant = 'divider',
  className = '',
}) => {
  const patternId = React.useId();

  if (variant === 'thin') {
    return (
      <div className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
        <svg
          className="w-full h-3.5 block"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id={`${patternId}-thin`}
              width="36"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="1" x2="36" y2="1" stroke="#E5D0B4" strokeWidth="1" />
              <line x1="0" y1="13" x2="36" y2="13" stroke="#E5D0B4" strokeWidth="1" />
              {/* Alternating cobalt diamond and terracotta dot */}
              <path
                d="M18 3 L23 7 L18 11 L13 7 Z"
                fill="none"
                stroke="#163a96"
                strokeWidth="1.15"
              />
              <circle cx="18" cy="7" r="1.3" fill="#a6160b" />
              <circle cx="0" cy="7" r="1.4" fill="#163a96" />
              <circle cx="36" cy="7" r="1.4" fill="#163a96" />
              <path d="M5 7 L10 7 M26 7 L31 7" stroke="#E5D0B4" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="14" fill={`url(#${patternId}-thin)`} />
        </svg>
      </div>
    );
  }

  if (variant === 'ornate') {
    return (
      <div className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
        <svg
          className="w-full h-6 block"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id={`${patternId}-ornate`}
              width="48"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="1.5" x2="48" y2="1.5" stroke="#163a96" strokeWidth="1" strokeOpacity="0.45" />
              <line x1="0" y1="22.5" x2="48" y2="22.5" stroke="#163a96" strokeWidth="1" strokeOpacity="0.45" />
              {/* Interlocking Talavera quatrefoil & diamond motif */}
              <path
                d="M24 4 L31 12 L24 20 L17 12 Z"
                fill="#fffdf9"
                stroke="#163a96"
                strokeWidth="1.25"
              />
              <path
                d="M24 7.5 L27.5 12 L24 16.5 L20.5 12 Z"
                fill="#a6160b"
              />
              {/* Side petals */}
              <path
                d="M0 12 Q6 6 12 12 Q6 18 0 12 Z"
                fill="none"
                stroke="#163a96"
                strokeWidth="1.1"
              />
              <path
                d="M48 12 Q42 6 36 12 Q42 18 48 12 Z"
                fill="none"
                stroke="#163a96"
                strokeWidth="1.1"
              />
              <circle cx="0" cy="12" r="2" fill="#163a96" />
              <circle cx="48" cy="12" r="2" fill="#163a96" />
              <circle cx="13.5" cy="12" r="1.2" fill="#a6160b" />
              <circle cx="34.5" cy="12" r="1.2" fill="#a6160b" />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill={`url(#${patternId}-ornate)`} />
        </svg>
      </div>
    );
  }

  // Default divider cenefa with centered Talavera medallion
  return (
    <div className={`relative w-full flex items-center justify-center my-2 select-none ${className}`} aria-hidden="true">
      <div className="w-full overflow-hidden">
        <svg className="w-full h-5 block" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={`${patternId}-div`}
              width="40"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="2" x2="40" y2="2" stroke="#E5D0B4" strokeWidth="1" />
              <line x1="0" y1="18" x2="40" y2="18" stroke="#E5D0B4" strokeWidth="1" />
              <path
                d="M20 4.5 L25.5 10 L20 15.5 L14.5 10 Z"
                fill="none"
                stroke="#163a96"
                strokeWidth="1.15"
              />
              <circle cx="20" cy="10" r="1.6" fill="#a6160b" />
              <path d="M2 10 L11 10 M29 10 L38 10" stroke="#163a96" strokeWidth="0.9" strokeOpacity="0.4" />
              <circle cx="0" cy="10" r="1.5" fill="#163a96" fillOpacity="0.7" />
              <circle cx="40" cy="10" r="1.5" fill="#163a96" fillOpacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="20" fill={`url(#${patternId}-div)`} />
        </svg>
      </div>
    </div>
  );
};

export const TalaveraCornerMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    className={`w-6 h-6 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M4 4 L18 4 L18 8 L8 8 L8 18 L4 18 Z"
      fill="#163a96"
    />
    <path
      d="M12 12 L20 12 L16 16 L12 20 Z"
      fill="#a6160b"
    />
    <circle cx="22" cy="6" r="1.75" fill="#a6160b" />
    <circle cx="6" cy="22" r="1.75" fill="#a6160b" />
  </svg>
);

export const TalaveraTileRosette: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
      stroke="#163a96"
      strokeWidth="1.5"
      fill="#fffdf9"
    />
    <circle cx="16" cy="16" r="3.5" fill="#a6160b" />
    <circle cx="16" cy="6" r="1.2" fill="#163a96" />
    <circle cx="16" cy="26" r="1.2" fill="#163a96" />
    <circle cx="6" cy="16" r="1.2" fill="#163a96" />
    <circle cx="26" cy="16" r="1.2" fill="#163a96" />
  </svg>
);

export const TalaveraFloralMosaicStrip: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const patternId = React.useId();

  return (
    <div className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
      <svg
        className="w-full h-9 block"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`${patternId}-mosaic`}
            width="72"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            {/* Warm ceramic glaze background */}
            <rect width="72" height="36" fill="#fff8ee" />

            {/* Top & bottom colorful mosaic tile rows */}
            <rect x="0" y="0" width="12" height="5" fill="#163a96" />
            <rect x="12" y="0" width="12" height="5" fill="#D49B27" />
            <rect x="24" y="0" width="12" height="5" fill="#a6160b" />
            <rect x="36" y="0" width="12" height="5" fill="#163a96" />
            <rect x="48" y="0" width="12" height="5" fill="#094909" />
            <rect x="60" y="0" width="12" height="5" fill="#D49B27" />

            <rect x="0" y="31" width="12" height="5" fill="#a6160b" />
            <rect x="12" y="31" width="12" height="5" fill="#163a96" />
            <rect x="24" y="31" width="12" height="5" fill="#094909" />
            <rect x="36" y="31" width="12" height="5" fill="#D49B27" />
            <rect x="48" y="31" width="12" height="5" fill="#163a96" />
            <rect x="60" y="31" width="12" height="5" fill="#a6160b" />

            {/* Subtle border hairlines */}
            <line x1="0" y1="6" x2="72" y2="6" stroke="#E5D0B4" strokeWidth="1" />
            <line x1="0" y1="30" x2="72" y2="30" stroke="#E5D0B4" strokeWidth="1" />

            {/* Tile divider vertical faint line */}
            <line x1="0" y1="6" x2="0" y2="30" stroke="#E5D0B4" strokeWidth="0.75" />

            {/* Central Talavera 4-petal cobalt flower with terracotta/gold center */}
            <path
              d="M36 9 C38.5 13 38.5 15.5 36 18 C33.5 15.5 33.5 13 36 9 Z"
              fill="#163a96"
            />
            <path
              d="M36 27 C38.5 23 38.5 20.5 36 18 C33.5 20.5 33.5 23 36 27 Z"
              fill="#163a96"
            />
            <path
              d="M27 18 C31 15.5 33.5 15.5 36 18 C33.5 20.5 31 20.5 27 18 Z"
              fill="#163a96"
            />
            <path
              d="M45 18 C41 15.5 38.5 15.5 36 18 C38.5 20.5 41 20.5 45 18 Z"
              fill="#163a96"
            />
            {/* Green diagonal leaves */}
            <path d="M36 18 L30.5 12.5" stroke="#094909" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M36 18 L41.5 12.5" stroke="#094909" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M36 18 L30.5 23.5" stroke="#094909" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M36 18 L41.5 23.5" stroke="#094909" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="36" cy="18" r="2.7" fill="#D49B27" stroke="#a6160b" strokeWidth="1.1" />

            {/* Side mosaic diamond medallions at tile seam */}
            <path d="M0 11 L7 18 L0 25 L-7 18 Z" fill="#a6160b" opacity="0.9" />
            <path d="M72 11 L79 18 L72 25 L65 18 Z" fill="#a6160b" opacity="0.9" />
            <circle cx="0" cy="18" r="2" fill="#fffdf9" />
            <circle cx="72" cy="18" r="2" fill="#fffdf9" />

            {/* Small terracotta & cobalt accent dots */}
            <circle cx="16" cy="12" r="1.4" fill="#a6160b" />
            <circle cx="16" cy="24" r="1.4" fill="#163a96" />
            <circle cx="56" cy="12" r="1.4" fill="#163a96" />
            <circle cx="56" cy="24" r="1.4" fill="#a6160b" />
          </pattern>
        </defs>
        <rect width="100%" height="36" fill={`url(#${patternId}-mosaic)`} />
      </svg>
    </div>
  );
};

interface PlumePetalSpec {
  angle: number;
  length: number;
  width: number;
  bend: number;
}

const TALAVERA_PLUME_PETALS: PlumePetalSpec[] = [
  { angle: -72, length: 22, width: 1.75, bend: -2.4 },
  { angle: -54, length: 24, width: 1.95, bend: -2.1 },
  { angle: -36, length: 25, width: 2.2, bend: -1.6 },
  { angle: -18, length: 28, width: 2.55, bend: -0.9 },
  { angle: 0, length: 35, width: 3.15, bend: 0 },
  { angle: 18, length: 28, width: 2.55, bend: 0.9 },
  { angle: 36, length: 25, width: 2.2, bend: 1.6 },
  { angle: 54, length: 24, width: 1.95, bend: 2.1 },
  { angle: 72, length: 22, width: 1.75, bend: 2.4 },
];

const renderPlumeFan = (cx: number, cy: number, flipDown = false) => (
  <g transform={`translate(${cx}, ${cy}) ${flipDown ? 'scale(1, -1)' : ''}`}>
    {TALAVERA_PLUME_PETALS.map((p, idx) => {
      const L = p.length;
      const w = p.width;
      const b = p.bend;
      const tipY = -(L - w * 1.05);
      const d = [
        `M 0 -1.5`,
        `C ${b * 0.2 - w * 0.16} ${-L * 0.42}, ${b * 0.8 - w} ${-L * 0.72}, ${b - w} ${tipY}`,
        `A ${w} ${w * 1.08} 0 0 1 ${b + w} ${tipY}`,
        `C ${b * 0.8 + w} ${-L * 0.72}, ${b * 0.2 + w * 0.16} ${-L * 0.42}, 0 -1.5 Z`,
      ].join(' ');
      return <path key={idx} d={d} transform={`rotate(${p.angle})`} fill="#0f2d8f" />;
    })}
  </g>
);

export const TalaveraPlumeBorder: React.FC<{
  className?: string;
  flip?: boolean;
}> = ({ className = '', flip = false }) => {
  const patternId = React.useId();

  return (
    <div
      className={`w-full overflow-hidden select-none bg-[#fffdf9] ${flip ? 'scale-y-[-1]' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-[46px] block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`${patternId}-plume`}
            width="68"
            height="46"
            patternUnits="userSpaceOnUse"
          >
            <rect width="68" height="46" fill="#fffdf9" />
            {/* Inverted fans aligned at tile seams for seamless infinite repeat */}
            {renderPlumeFan(0, 2, true)}
            {renderPlumeFan(68, 2, true)}
            {/* Upright fan centered */}
            {renderPlumeFan(34, 44, false)}
          </pattern>
        </defs>
        <rect width="100%" height="46" fill={`url(#${patternId}-plume)`} />
      </svg>
    </div>
  );
};

