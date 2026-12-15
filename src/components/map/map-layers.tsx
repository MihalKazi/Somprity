import map from "@/data/bd-map.json";

/** Static, server-rendered map ink. The client InkMap wraps it and handles interaction. */
export function MapLayers() {
  return (
    <>
      <defs>
        <clipPath id="bd-clip">
          {map.divisions.map((v) => (
            <path key={v.id} d={v.d} />
          ))}
        </clipPath>
      </defs>
      {/* soft paper shadow under the country, like a cut-out laid on the page */}
      <g aria-hidden className="map-shadow" transform="translate(6 9)">
        {map.divisions.map((v) => (
          <path key={v.id} d={v.d} fill="rgb(28 47 90 / 0.10)" />
        ))}
      </g>
      <g className="map-wash" aria-hidden>
        {map.districts.map((x, i) => (
          <path
            key={x.id}
            d={x.d}
            data-d={x.id}
            data-div={x.division}
            className="district"
            style={{ ["--tone" as string]: 0.78 + ((i * 37) % 23) / 100 }}
          />
        ))}
      </g>
      {/* printed-ink grain over the wash, like the deck's illustrated map */}
      <rect className="map-grain" x="0" y="0" width={map.width} height={map.height} clipPath="url(#bd-clip)" filter="url(#map-grain)" aria-hidden />
      <g clipPath="url(#bd-clip)" className="map-rivers" aria-hidden>
        {map.rivers.map((r, i) => (
          <path key={i} d={r.d} className="river" />
        ))}
      </g>
      <g className="map-lines" aria-hidden>
        {map.divisions.map((v) => (
          <path key={v.id} d={v.d} className="division-line" data-div={v.id} />
        ))}
      </g>
    </>
  );
}
