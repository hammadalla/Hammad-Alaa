/** DIRECTION B — the same rig, lit as paper: warm white sheet, blue key bounce. */
export const sceneTheme = {
  env: {
    top: '#f4f1ea',
    middle: '#cfcac0',
    bottom: '#8d8880',
    warmBlob: 'rgba(255,255,255,0.95)',
    coolBlob: 'rgba(37,71,232,0.35)',
    accentBlob: 'rgba(37,71,232,0.25)',
    strip: 'rgba(255,255,255,',
  },
  graphite: 0x6f6c65,
  graphiteDark: 0xb9b4a9,
  copper: 0x2547e8,
  paper: {
    sheet: '#f8f5ef',
    grid: 'rgba(20,19,16,0.06)',
    ink: 'rgba(20,19,16,',
    accent: 'rgba(37,71,232,0.85)',
  },
  lights: {
    key: 0xfff6e8,
    rim: 0xffffff,
    bounce: 0x2547e8,
    ambient: 0x4a4a52,
  },
  toneMappingExposure: 1.0,
} as const;
