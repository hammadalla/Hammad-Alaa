/**
 * VISUAL LAYER — 3D palette. Pairs with src/theme/theme.css.
 * A new direction changes this file and theme.css; the scene rig stays.
 */
export const sceneTheme = {
  /* painted environment: dark studio, warm key upper-left, cool bounce right */
  env: {
    top: '#33333a',
    middle: '#0d0d10',
    bottom: '#050506',
    warmBlob: 'rgba(255,186,132,0.95)',
    coolBlob: 'rgba(122,140,235,0.4)',
    accentBlob: 'rgba(210,96,58,0.3)',
    strip: 'rgba(255,255,255,', // alpha appended per strip
  },
  /* materials */
  graphite: 0x3a3a40,
  graphiteDark: 0x8d8d96,
  copper: 0xb4612f,
  /* the wireframe sheet */
  paper: {
    sheet: '#ece7dc',
    grid: 'rgba(24,20,16,0.055)',
    ink: 'rgba(24,20,16,', // alpha appended per block
    accent: 'rgba(210,96,58,0.9)',
  },
  /* lights */
  lights: {
    key: 0xfff4ea,
    rim: 0xffffff,
    bounce: 0xd2603a,
    ambient: 0x1a1a20,
  },
  toneMappingExposure: 1.08,
} as const;
