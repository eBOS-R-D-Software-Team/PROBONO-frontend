// src/config/cvsConfig.js
// Central config for the CVS / Vcomfort tool.
// The dummy building (/cvs) is untouched; this drives the AIAS card (/cvs-aias).
//
// HOW THE SWITCH WORKS:
//   - Right now CVS_AIAS = AIAS_TEMP_DUMMY  -> runs on the dummy API (live data).
//   - When the new AIAS API + files are ready:
//        1) set AIAS_API_HOST below to the real host
//        2) change the last line to:  export const CVS_AIAS = AIAS_FINAL;
//   Nothing else in the code needs to change.

// Shared UI options (same for both profiles)
const SHARED = {
  variables: ["T", "PMV", "velocity"],                   // 2D dropdown (later step)
  planes: ["Transversal", "Horizontal", "Longitudinal"], // 2D dropdown (later step)
  pollIntervalMs: 60000,                                 // refresh every 1 min (no sliders)
};

// ─── Dummy building (current — kept as reference) ──────────────────
export const CVS_DUMMY = {
  room: "ROM_Kitchen2Dummy",
  pointsUrl:
    "https://data-platform.cds-probono.eu/cvs/points?rom=ROM_Kitchen2Dummy&tendencies=all&tendencies_format=json",
  contourApiBase:
    "https://data-platform.cds-probono.eu/cvs/contour?rom=ROM_Kitchen2Dummy&contour=T",
  vtpUrl: "/TemperatureContourExample.vtp",
  vtuUrl: "/internal.vtu",
  stlUrl: "/BuildingBoundary.stl",
};

// ─── TEMPORARY: dummy API + dummy files, so the AIAS card shows live, smooth
//     data right now. The viewers send NO params (final AIAS behaviour), so the
//     params the dummy API needs are baked into the URLs here. ───────────────
const AIAS_TEMP_DUMMY = {
  ...SHARED,
  room: "ROM_Kitchen2Dummy",
  pointsUrl:
    "https://data-platform.cds-probono.eu/cvs/points?rom=ROM_Kitchen2Dummy&tendencies=all&tendencies_format=json&params=2",
  contourApiBase:
    "https://data-platform.cds-probono.eu/cvs/contour?rom=ROM_Kitchen2Dummy&contour=T&params=3",
  vtpUrl: "/TemperatureContourExample.vtp",
  vtuUrl: "/internal.vtu",
    stlUrl: "/aias/AIAS_AarhusCampus.stl",
};

// ─── FINAL: real AIAS building. Fill the host + files, then flip the switch. ──
const AIAS_API_HOST = "https://NewURL"; // <-- TODO(ITA): real API host
const AIAS_FINAL = {
  ...SHARED,
  room: "ROM_AIAS",
  pointsUrl: `${AIAS_API_HOST}/cvs/points?rom=ROM_AIAS&tendencies=all&tendencies_format=json`,
  contourApiBase: `${AIAS_API_HOST}/cvs/contour?rom=ROM_AIAS&contour=T_HorizontalPlane`,
  vtpUrl: "/aias/TemperatureContourExample.vtp", // TODO: real VTP template
  vtuUrl: "/aias/internal.vtu",                  // TODO: real VTU
  stlUrl: "/aias/AIAS_AarhusCampus.stl",         // heavy (~116MB) — to be trimmed
};

// ─── ACTIVE PROFILE ────────────────────────────────────────────────────────
// TEMP for now. Switch to AIAS_FINAL when the new API + files are ready.
export const CVS_AIAS = AIAS_TEMP_DUMMY;