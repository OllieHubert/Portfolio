import { useEffect, useMemo, useState } from 'react'
import { GCP_ORDER, GEOREF_PLACEMENT } from '../data/georefPlacement'

const STEPS = [
  {
    title: 'Unreferenced scan',
    body: 'A USGS topo is just pixels — no idea where it sits on the Bay yet.',
  },
  {
    title: 'Mark GCPs on the sheet',
    body: 'Highlight control points — Golden Gate Bridge first (¼ from the left, halfway up), then a few other ties.',
  },
  {
    title: 'Correlate to the Bay Area',
    body: 'Those GCPs link to matching pins on the California Bay basemap — still no full sheet dropped yet.',
  },
  {
    title: 'Place it on the Bay',
    body: 'The warp locks and the topo lands on the computed Bay footprint — Golden Gate on the sheet meets the Bay mouth on the basemap.',
  },
] as const

type GcpId = (typeof GCP_ORDER)[number]

export function GeorefCompare() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [gcpCount, setGcpCount] = useState(0)

  const { overlay, sheetGcps, mapGcps, basemap } = GEOREF_PLACEMENT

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
      setGcpCount(0)
      let n = 0
      const id = window.setInterval(() => {
        n += 1
        setGcpCount(n)
        if (n >= GCP_ORDER.length) window.clearInterval(id)
      }, 520)
      return () => window.clearInterval(id)
    }
    setGcpCount(GCP_ORDER.length)
  }, [step])

  const label = useMemo(() => STEPS[step], [step])

  const visibleIds = useMemo(() => {
    if (gcpCount <= 0) return new Set<GcpId>()
    return new Set(GCP_ORDER.slice(0, gcpCount))
  }, [gcpCount])

  return (
    <div className="compare-block" aria-label="Georeferencing explained">
      <div className="compare-head">
        <p className="section-label">01 · Georeference</p>
        <h3 className="compare-title">Sync a scan onto the Bay Area</h3>
        <p className="compare-lead">
          Georeferencing lines up an unlocated map with a basemap. We mark
          control points on the sheet — including the Golden Gate Bridge — then
          tie them to the Bay and drop the map on a computed footprint.
        </p>
      </div>

      <div
        className={`geo-stage ca-stage step-${step}`}
        aria-label="Georeferencing animation"
      >
        <div className="ca-basemap" aria-hidden="true">
          {/* Aspect-locked frame so % coords match the image pixels we measured */}
          <div className="ca-frame">
            <img src={basemap} alt="" className="ca-img" />
            <span className="us-label">Bay Area · CA</span>

            {GCP_ORDER.map((id) => {
              const pin = mapGcps[id]
              const meta = sheetGcps[id]
              return (
                <span
                  key={`map-${id}`}
                  className={`gcp map-gcp${visibleIds.has(id) && step >= 2 ? ' show' : ''}${meta.named ? ' named' : ''}`}
                  style={{ left: `${pin.left}%`, top: `${pin.top}%` }}
                  title={meta.label}
                >
                  {id}
                </span>
              )
            })}

            <div
              className="sf-settled"
              style={{
                left: `${overlay.left}%`,
                top: `${overlay.top}%`,
                width: `${overlay.width}%`,
                height: `${overlay.height}%`,
              }}
            >
              <img
                src="/images/georef/sf-topo.jpg"
                alt="Georeferenced San Francisco North topo placed on the Bay Area"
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
          {GCP_ORDER.map((id) => {
            const meta = sheetGcps[id]
            return (
              <span
                key={`sheet-${id}`}
                className={`gcp sheet-gcp${visibleIds.has(id) && step >= 1 ? ' show' : ''}${meta.named ? ' named' : ''}`}
                style={{ left: `${meta.left}%`, top: `${meta.top}%` }}
              >
                {id}
                {meta.named && visibleIds.has(id) && step >= 1 && (
                  <em className="gcp-name">{meta.label}</em>
                )}
              </span>
            )
          })}
        </div>

        <div
          className={`gcp-beams${step === 2 ? ' on' : ''}`}
          aria-hidden="true"
        >
          {GCP_ORDER.map((id) =>
            visibleIds.has(id) ? (
              <span
                key={`beam-${id}`}
                className={`beam beam-${id.toLowerCase()}${sheetGcps[id].named ? ' named' : ''}`}
              />
            ) : null,
          )}
        </div>

        <div className="coord-readout" aria-hidden="true">
          <span>GCPs · {step === 0 ? 0 : Math.min(gcpCount, 4)} / 4</span>
          <span>
            {step < 2
              ? 'awaiting Bay ties'
              : step === 2
                ? 'Bay pins only'
                : 'computed footprint'}
          </span>
          <span>GG anchored · SF North</span>
        </div>
      </div>

      {step >= 1 && gcpCount > 0 && (
        <ul className="gcp-table" aria-label="Ground control point pairs">
          {GCP_ORDER.filter((id) => visibleIds.has(id)).map((id) => {
            const meta = sheetGcps[id]
            return (
              <li key={id} className={meta.named ? 'named' : ''}>
                <strong>
                  {id}
                  {meta.named ? ' · named' : ''}
                </strong>
                <span>{meta.label}</span>
                <em>{meta.coord}</em>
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
          <span>placed on Bay</span>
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
