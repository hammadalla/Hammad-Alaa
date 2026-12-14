/** DIRECTION C — kinetic: lime environment, white rim, harder contrast. */
export const sceneTheme = {
  env: {
    top: '#2c2c33',
    middle: '#0b0b0e',
    bottom: '#040405',
    warmBlob: 'rgba(200,255,61,0.85)',
    coolBlob: 'rgba(150,170,255,0.45)',
    accentBlob: 'rgba(255,255,255,0.22)',
    strip: 'rgba(255,255,255,',
  },
  graphite: 0x2a2a30,
  graphiteDark: 0x8d8d96,
  copper: 0xa8d92f,
  paper: {
    sheet: '#f2f4ee',
    grid: 'rgba(10,10,12,0.07)',
    ink: 'rgba(10,10,12,',
    accent: 'rgba(200,255,61,0.9)',
  },
  lights: {
    key: 0xffffff,
    rim: 0xffffff,
    bounce: 0xc8ff3d,
    ambient: 0x14141a,
  },
  toneMappingExposure: 1.05,
} as const;
