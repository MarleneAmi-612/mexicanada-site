import React from 'react';

interface QrMatrixProps {
  seed: string;
  size?: number;
  variant?: 'classic' | 'cobalt';
  className?: string;
}

/**
 * Generates a crisp, deterministic QR matrix SVG with finder patterns
 * and cobalt blue (#163a96) or dark ink modules for CoDi payment previews.
 */
export const QrMatrix: React.FC<QrMatrixProps> = ({
  seed,
  size = 132,
  variant = 'cobalt',
  className = '',
}) => {
  const gridSize = 21;
  const isCobalt = variant === 'cobalt';
  const moduleFill = isCobalt ? '#163a96' : '#2C221E';

  // Deterministic hash from seed string
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinderArea = (r: number, c: number) => {
    const topLeft = r < 7 && c < 7;
    const topRight = r < 7 && c >= gridSize - 7;
    const bottomLeft = r >= gridSize - 7 && c < 7;
    return topLeft || topRight || bottomLeft;
  };

  const renderFinder = (x: number, y: number) => (
    <g key={`finder-${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} fill={moduleFill} />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="#fffdf9" />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill="#163a96" />
    </g>
  );

  const cells: React.ReactElement[] = [];
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (isFinderArea(r, c)) continue;
      // Leave quiet center badge area only in classic variant
      if (!isCobalt && r >= 8 && r <= 12 && c >= 8 && c <= 12) continue;

      // Timing patterns
      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) {
          cells.push(
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width={1}
              height={1}
              fill={moduleFill}
            />
          );
        }
        continue;
      }

      const bitVal = ((hash ^ (r * 31 + c * 17)) >>> ((r + c) % 16)) & 1;
      const altVal = (r * 7 + c * 13 + seed.length * 5) % 3 === 0 ? 1 : 0;
      if (bitVal ^ altVal) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c}
            y={r}
            width={1}
            height={1}
            fill={moduleFill}
          />
        );
      }
    }
  }

  return (
    <div
      className={`inline-flex flex-col items-center justify-center bg-[#fffdf9] border border-[#E5D0B4] ${
        isCobalt
          ? 'p-3.5 rounded-2xl shadow-[0_4px_0_0_#ead9c3]'
          : 'p-3 rounded-lg'
      } ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`-0.5 -0.5 ${gridSize + 1} ${gridSize + 1}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label={`Código QR CoDi para ${seed}`}
      >
        <rect
          x={-0.5}
          y={-0.5}
          width={gridSize + 1}
          height={gridSize + 1}
          fill="#fffdf9"
        />
        {renderFinder(0, 0)}
        {renderFinder(gridSize - 7, 0)}
        {renderFinder(0, gridSize - 7)}
        {cells}
        {!isCobalt && (
          <>
            <rect
              x={8.2}
              y={8.2}
              width={4.6}
              height={4.6}
              rx={0.8}
              fill="#fffdf9"
              stroke="#163a96"
              strokeWidth={0.45}
            />
            <text
              x={10.5}
              y={11.1}
              textAnchor="middle"
              fontSize="1.85"
              fontWeight="700"
              fill="#163a96"
              fontFamily="Playfair Display, serif"
            >
              CoDi
            </text>
          </>
        )}
      </svg>
    </div>
  );
};
