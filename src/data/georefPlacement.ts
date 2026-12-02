/**
 * Placement computed from the Bay Area basemap pixels:
 * - Detected Golden Gate / Bay mouth on california-bay.jpg
 * - SF North overlay anchored so sheet GCP B (25% left, 50% top) lands on that mouth
 * - Other GCP basemap pins derived from the same overlay rectangle
 *
 * Recompute with scripts if the basemap image changes.
 */
export const GEOREF_PLACEMENT = {
  basemap: '/images/georef/california-bay.jpg',
  /** Overlay box as % of the basemap image box */
  overlay: {
    left: 35.44,
    top: 41.33,
    width: 24.0,
    height: 23.08,
  },
  /** Sheet-space GCPs (percent of the floating / settled scan) */
  sheetGcps: {
    A: { left: 58, top: 22, label: 'Angel Island', named: false, coord: '37.86°N 122.43°W' },
    B: {
      left: 25,
      top: 50,
      label: 'Golden Gate Bridge',
      named: true,
      coord: '37.82°N 122.48°W',
    },
    C: { left: 62, top: 48, label: 'Alcatraz', named: false, coord: '37.83°N 122.42°W' },
    D: { left: 32, top: 62, label: 'Presidio', named: false, coord: '37.80°N 122.47°W' },
  },
  /** Basemap pins as % of the basemap image box */
  mapGcps: {
    A: { left: 49.36, top: 46.4 },
    B: { left: 41.44, top: 52.86 },
    C: { left: 50.32, top: 52.4 },
    D: { left: 43.12, top: 55.63 },
  },
} as const

export const GCP_ORDER = ['B', 'A', 'C', 'D'] as const
