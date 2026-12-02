export function DigitizeCompare() {
  return (
    <div className="compare-block" aria-label="Digitization explained">
      <div className="compare-head">
        <p className="section-label">02 · Digitize</p>
        <h3 className="compare-title">Trace map colors into real vector data</h3>
        <p className="compare-lead">
          Digitization turns painted geology into polygons and lines with
          attributes. You follow the legend — each color becomes a feature you
          can query, not just a picture.
        </p>
      </div>

      <figure className="concept-figure">
        <img
          src="/images/quebec/digitize-trace-diagram.jpg"
          alt="Diagram of a colorful geologic map tracing into vector polygons with attribute tags via Trace and Attributes arrows"
        />
        <figcaption>
          Map + legend → traced units — arrows show how colors become vectors
          with codes.
        </figcaption>
      </figure>

      <div className="concept-flow" aria-hidden="true">
        <div className="flow-chip">
          <strong>Input</strong>
          <span>placed map</span>
        </div>
        <span className="flow-arrow">→</span>
        <div className="flow-chip hot">
          <strong>Digitize</strong>
          <span>trace · attribute</span>
        </div>
        <span className="flow-arrow">→</span>
        <div className="flow-chip">
          <strong>Output</strong>
          <span>vector layers</span>
        </div>
      </div>
    </div>
  )
}
