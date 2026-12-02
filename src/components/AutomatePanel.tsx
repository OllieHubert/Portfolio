export function AutomatePanel() {
  return (
    <div className="compare-block automate-block" aria-label="Automated headless pipeline">
      <div className="compare-head">
        <p className="section-label">03 · Automate</p>
        <h3 className="compare-title">Now it just happens — no GIS required</h3>
        <p className="compare-lead">
          The point of the clinic pipeline isn&apos;t another tutorial. Georef +
          digitize run headless: feed maps in, get positioned rasters and
          attributed vectors out — no ArcMap session, no QGIS clicking, no
          analyst parked on every sheet.
        </p>
      </div>

      <div className="auto-flow" aria-hidden="true">
        <div className="auto-node">
          <strong>Maps in</strong>
          <span>scans · sheets · PDFs</span>
        </div>
        <span className="auto-arrow">⟶</span>
        <div className="auto-node hot">
          <strong>Headless pipeline</strong>
          <span>georef + digitize · cheap by design</span>
        </div>
        <span className="auto-arrow">⟶</span>
        <div className="auto-node">
          <strong>Data out</strong>
          <span>placed rasters · vectors · attrs</span>
        </div>
      </div>

      <ul className="auto-points">
        <li>
          <strong>Immediate.</strong> Once a sheet hits the queue, placement and
          vectorization kick off without opening a GIS UI.
        </li>
        <li>
          <strong>No desktop GIS.</strong> Analysts aren&apos;t hand-entering
          DMS or tracing every contact — the system owns the repetition.
        </li>
        <li>
          <strong>Cost-aware architecture.</strong> I designed the pipeline and
          headless layout to stay thrifty at scale — fewer idle machines, clearer
          stages, maps that keep moving.
        </li>
      </ul>
    </div>
  )
}
