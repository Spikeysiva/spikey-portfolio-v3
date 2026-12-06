export default function PixelAvatar({ size = 104 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-label="Spikey Siva pixel portrait">
      {/* Hair */}
      <rect x="4" y="1" width="8"  height="2" fill="#141414"/>
      <rect x="3" y="2" width="10" height="3" fill="#141414"/>
      {/* Face */}
      <rect x="4" y="5"  width="8" height="7" fill="#F2B880"/>
      <rect x="3" y="7"  width="1" height="2" fill="#E09F67"/>
      <rect x="12" y="7" width="1" height="2" fill="#E09F67"/>
      {/* Glasses */}
      <rect x="4" y="6" width="3" height="3" fill="#111111"/>
      <rect x="9" y="6" width="3" height="3" fill="#111111"/>
      <rect x="7" y="7" width="2" height="1" fill="#111111"/>
      <rect x="5" y="7" width="1" height="1" fill="#FFFFFF"/>
      <rect x="10" y="7" width="1" height="1" fill="#FFFFFF"/>
      {/* Mouth / beard */}
      <rect x="5"  y="10" width="6" height="3" fill="#1C1C1C"/>
      <rect x="7"  y="10" width="2" height="1" fill="#D97757"/>
      {/* Shirt */}
      <rect x="3" y="13" width="10" height="3" fill="#141414"/>
    </svg>
  );
}
