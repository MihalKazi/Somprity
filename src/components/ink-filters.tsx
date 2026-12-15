/** Shared SVG filters: rough ink edge for stamps, watercolor bleed for the map. */
export function InkFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <filter id="ink-rough" x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
        </filter>
        <filter id="watercolor" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="5" result="edge" />
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="2" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.45 1" result="grainAlpha" />
          <feComposite in="edge" in2="grainAlpha" operator="in" />
        </filter>
        <filter id="map-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.55 0.8" numOctaves="3" seed="11" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.25  0 0 0 0 0.24  0 0 0 0.5 -0.22" />
        </filter>
      </defs>
    </svg>
  );
}
