import { AutomatePanel } from './AutomatePanel'
import { DigitizeCompare } from './DigitizeCompare'
import { GeorefCompare } from './GeorefCompare'

export function Clinic() {
  return (
    <section className="section" id="clinic">
      <div className="section-inner">
        <p className="section-label">Clinic Mode</p>
        <h2 className="section-title">KoBold Metals × Harvey Mudd</h2>
        <p className="section-lead">
          Year-long clinic work on georeferencing and digitizing geological
          survey maps — and designing a cheap headless pipeline so the hard
          GIS chores stop being the bottleneck.
        </p>

        <div className="about-copy clinic-intro">
          <p>
            A flat scan is a picture. Georeferencing answers where it sits on
            Earth. Digitization turns legend colors into queryable geology.
            My focus is the system that does both automatically — architecture
            that scales without lighting money on fire.
          </p>
        </div>

        <div className="clinic-demos stacked">
          <GeorefCompare />
          <DigitizeCompare />
          <AutomatePanel />
        </div>

        <p className="shot-caption clinic-credit">
          Teaching animation uses a public-domain USGS SF North (1947) sheet on
          a California outline. The Copperbelt screenshot is a real georeference
          result — clinic pipeline code stays private.
        </p>
      </div>
    </section>
  )
}
