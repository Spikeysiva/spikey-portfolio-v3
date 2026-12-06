export default function PixelGhost({ size = 58 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-label="Pixel wizard ghost">
      {/* Hat */}
      <rect x="7" y="1" width="2" height="1" fill="#9333EA"/>
      <rect x="6" y="2" width="4" height="1" fill="#7E22CE"/>
      <rect x="5" y="3" width="6" height="1" fill="#9333EA"/>
      <rect x="4" y="4" width="8" height="1" fill="#FACC15"/>
      <rect x="3" y="5" width="10" height="1" fill="#6B21A8"/>
      {/* Body */}
      <rect x="4" y="6"  width="8"  height="6" fill="#FFFFFF"/>
      <rect x="3" y="8"  width="10" height="4" fill="#FFFFFF"/>
      {/* Wavy hem */}
      <rect x="4"  y="12" width="2" height="2" fill="#FFFFFF"/>
      <rect x="7"  y="12" width="2" height="2" fill="#FFFFFF"/>
      <rect x="10" y="12" width="2" height="2" fill="#FFFFFF"/>
      {/* Eyes */}
      <rect x="6" y="8" width="1" height="2" fill="#111209"/>
      <rect x="9" y="8" width="1" height="2" fill="#111209"/>
    </svg>
  );
}
