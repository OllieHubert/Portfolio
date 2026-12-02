import { useEffect, useMemo, useState } from 'react'

const STEPS = [
  {
    title: 'Unreferenced scan',
    body: 'A USGS topo is just pixels — no idea where it sits in California yet.',
  },
  {
    title: 'Mark GCPs on the sheet',
    body: 'Highlight control points on the scan — including the real Golden Gate Bridge — plus a couple of other ties.',
  },
  {
    title: 'Correlate to the Bay Area',
    body: 'Those GCPs link to tiny matching pins on the California basemap at San Francisco Bay — still no full sheet dropped yet.',
  },
  {
    title: 'Place it on the Bay',
    body: 'The warp locks and the topo lands correctly over the Bay Area on the California basemap.',
  },
] as const

const GCPS = [
  {
    id: 'A',
    label: 'Angel Island',
    named: false,
    sheet: { left: '58%', top: '22%' },
    coord: '37.86°N 122.43°W',
  },
  {
    id: 'B',
    label: 'Golden Gate Bridge',
    named: true,
    // ~1/4 from left, ~1/2 up on the displayed scan
    sheet: { left: '25%', top: '50%' },
    coord: '37.82°N 122.48°W',
  },
  {
    id: 'C',
    label: 'Alcatraz',
    named: false,
    sheet: { left: '62%', top: '48%' },
    coord: '37.83°N 122.42°W',
  },
  {
    id: 'D',
    label: 'Presidio',
    named: false,
    sheet: { left: '32%', top: '62%' },
    coord: '37.80°N 122.47°W',
  },
] as const

export function GeorefCompare() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [gcpCount, setGcpCount] = useState(0)

  useEffect(() => {
    if (!playing) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length)
    }, 3600)
    return () => window.clearInterval(id)
  }, [playing])

  useEffect(() => {
    if (step === 0) {
      setGcpCount(0)
      return
    }
    if (step === 1) {
      // Show Golden Gate first, then the others
      setGcpCount(0)
      const order = [1, 0, 2, 3] // B first (Golden Gate), then A, C, D
      let n = 0
      const id = window.setInterval(() => {
        n += 1
        setGcpCount(n)
        if (n >= order.length) window.clearInterval(id)
      }, 520)
      return () => window.clearInterval(id)
    }
    setGcpCount(GCPS.length)
  }, [step])

  const label = useMemo(() => STEPS[step], [step])

  const visibleIds = useMemo(() => {
    if (gcpCount <= 0) return new Set<string>()
    // Reveal Golden Gate (B) first, then the rest in listed order excluding B
    const order = ['B', 'A', 'C', 'D']
    return new Set(order.slice(0, gcpCount))
  }, [gcpCount])

  return (
    <div className="compare-block" aria-label="Georeferencing explained">
      <div className="compare-head">
        <p className="section-label">01 · Georeference</p>
        <h3 className="compare-title">Sync a scan onto California</h3>
        <p className="compare-lead">
          Georeferencing lines up an unlocated map with a basemap. We mark
          control points on the sheet — including the Golden Gate Bridge — then
          tie them to the Bay Area and drop the map where it belongs.
        </p>
      </div>

      <div
        className={`geo-stage ca-stage step-${step}`}
        aria-label="Georeferencing animation"
      >
        <div className="ca-basemap" aria-hidden="true">
          <img
            src="/images/georef/california.jpg"
            alt=""
            className="ca-img"
          />
          <span className="us-label">California</span>

          <div className="bay-target">
            {GCPS.map((gcp) => (
              <span
                key={`map-${gcp.id}`}
                className={`gcp map-gcp gcp-${gcp.id.toLowerCase()}${visibleIds.has(gcp.id) && step >= 2 ? ' show' : ''}${gcp.named ? ' named' : ''}`}
                title={gcp.label}
              >
                {gcp.id}
              </span>
            ))}

            <div className="sf-settled">
              <img
                src="/images/georef/sf-topo.jpg"
                alt="Georeferenced San Francisco topo placed on the California Bay Area"
              />
            </div>
          </div>
        </div>

        <div className="scan-layer sf-scan" aria-hidden="true">
          <img
            src="/images/georef/sf-topo.jpg"
            alt=""
            className="scan-img"
          />
          <span className="scan-label">USGS SF North · 1947 · unreferenced</span>
          {GCPS.map((gcp) => (
            <span
              key={`sheet-${gcp.id}`}
              className={`gcp sheet-gcp${visibleIds.has(gcp.id) && step >= 1 ? ' show' : ''}${gcp.named ? ' named' : ''}`}
              style={gcp.sheet}
            >
              {gcp.id}
              {gcp.named && visibleIds.has(gcp.id) && step >= 1 && (
                <em className="gcp-name">{gcp.label}</em>
              )}
            </span>
          ))}
        </div>

        <div
          className={`gcp-beams${step === 2 ? ' on' : ''}`}
          aria-hidden="true"
        >
          {GCPS.map((gcp) =>
            visibleIds.has(gcp.id) ? (
              <span
                key={`beam-${gcp.id}`}
                className={`beam beam-${gcp.id.toLowerCase()}${gcp.named ? ' named' : ''}`}
              />
            ) : null,
          )}
        </div>

        <div className="coord-readout" aria-hidden="true">
          <span>GCPs · {step === 0 ? 0 : Math.min(gcpCount, 4)} / 4</span>
          <span>
            {step < 2
              ? 'awaiting California ties'
              : step === 2
                ? 'Bay Area pins'
                : 'placed on the Bay'}
          </span>
          <span>Golden Gate · SF Bay</span>
        </div>
      </div>

      {step >= 1 && gcpCount > 0 && (
        <ul className="gcp-table" aria-label="Ground control point pairs">
          {(['B', 'A', 'C', 'D'] as const)
            .filter((id) => visibleIds.has(id))
            .map((id) => {
              const gcp = GCPS.find((g) => g.id === id)!
              return (
                <li key={gcp.id} className={gcp.named ? 'named' : ''}>
                  <strong>
                    {gcp.id}
                    {gcp.named ? ' · named' : ''}
                  </strong>
                  <span>{gcp.label}</span>
                  <em>{gcp.coord}</em>
                </li>
              )
            })}
        </ul>
      )}

      <div className="geo-caption">
        <p className="geo-step-index">
          Step {step + 1} / {STEPS.length}
        </p>
        <h5>{label.title}</h5>
        <p>{label.body}</p>
      </div>

      <div className="mini-caption-row">
        <div className="geo-dots" role="tablist" aria-label="Georeference steps">
          {STEPS.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === step}
              className={i === step ? 'on' : ''}
              onClick={() => {
                setPlaying(false)
                setStep(i)
              }}
            />
          ))}
        </div>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="concept-flow" aria-hidden="true">
        <div className="flow-chip">
          <strong>Input</strong>
          <span>map scan</span>
        </div>
        <span className="flow-arrow">→</span>
        <div className="flow-chip hot">
          <strong>Georef</strong>
          <span>GCPs · warp</span>
        </div>
        <span className="flow-arrow">→</span>
        <div className="flow-chip">
          <strong>Output</strong>
          <span>placed on CA</span>
        </div>
      </div>

      <div className="real-example">
        <div className="compare-badge lime">Real example</div>
        <h4 className="real-example-title">Copperbelt sheets on a live basemap</h4>
        <p className="real-example-lead">
          A georeference I actually ran: scanned geology overlays locked onto
          modern map tiles around Lubumbashi (DRC) / the Zambia border — same
          idea as the demo, real survey paper meeting real Earth coordinates.
        </p>
        <figure className="concept-figure real-shot">
          <img
            src="/images/georef/copperbelt-georef-example.jpg"
            alt="Georeferenced Geology of the Copperbelt map sheets overlaid on a modern basemap near Lubumbashi and the DRC–Zambia border"
          />
          <figcaption>
            “Geology of the Copperbelt” scans placed on the basemap — punched
            paper edges and all — aligned so roads, borders, and geology line up.
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
