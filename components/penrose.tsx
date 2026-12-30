// On a triangular grid, one horizontal step and √3 vertical units give 60°.
const unit = 16;
const rowsPerBand = 6;
const centerY = 7 / 3;

function Face() {
  return Array.from({ length: 9 * rowsPerBand + 1 }, (_, i) => {
    const row = i / rowsPerBand - 4;
    const y = (row - centerY) * Math.sqrt(3) * unit;
    // At the elbow the short hatching continues along the entire next leg.
    const left = -5 - row;
    const right = row < 4 ? -3 - row : 1 + row;
    // Fade the short strokes towards the inside corner.
    const light = row < 4 ? 0.98 - 0.68 * ((row + 4) / 8) ** 2 : 1;
    return <line strokeOpacity={light} stroke={row >= 4 ? "url(#penrose-light)" : undefined} key={i} x1={left * unit} x2={right * unit} y1={y} y2={y} />;
  });
}

export function Penrose() {
  return (
    <svg
      viewBox="-180 -195 360 320"
      aria-hidden="true"
      className="w-56 md:w-72 justify-self-center md:justify-self-end"
      stroke="#8dfbd0"
      strokeWidth="1.15"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id="penrose-light" gradientUnits="userSpaceOnUse" x1="-160" x2="96">
          <stop stopColor="#8dfbd0" stopOpacity=".32" />
          <stop offset=".65" stopColor="#8dfbd0" />
          <stop offset="1" stopColor="#8dfbd0" stopOpacity=".48" />
        </linearGradient>
      </defs>
      {[0, 120, 240].map(angle => (
        <g key={angle} transform={`rotate(${angle})`}>
          <Face />
        </g>
      ))}
    </svg>
  );
}
