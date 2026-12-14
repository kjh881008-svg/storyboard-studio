/* Storyboard Studio — data model, presets, example project */

export const LENSES = [24, 35, 50, 85, 100];

export const ASPECTS = { '9:16': 9 / 16, '16:9': 16 / 9 };

export const TYPE_LABELS = {
  mannequin: '인물',
  device: '소품',
  mirror: '거울',
  pedestal: '받침',
  pillar: '기둥',
};

export const POSE_LABELS = {
  stand: '서기',
  walk: '워킹',
  mirror: '거울 보기',
  hold: '소품 들기',
};

/* span = vertical frame height (m) at the subject distance; used to pick the shot size */
export const SHOT_PRESETS = [
  { code: 'ELS', ko: '익스트림 롱', en: 'Extreme Long Shot', span: 30, height: 7.0, target: 1.6, lens: 24 },
  { code: 'LS', ko: '풀 샷', en: 'Long Shot', span: 4.6, height: 1.85, target: 1.0, lens: 35 },
  { code: 'MLS', ko: '미디엄 롱', en: 'Medium Long Shot', span: 2.6, height: 1.5, target: 1.15, lens: 35 },
  { code: 'MS', ko: '미디엄', en: 'Medium Shot', span: 1.5, height: 1.4, target: 1.25, lens: 50 },
  { code: 'MCU', ko: '미디엄 클로즈업', en: 'Medium Close-Up', span: 0.95, height: 1.5, target: 1.45, lens: 85 },
  { code: 'CU', ko: '클로즈업', en: 'Close-Up', span: 0.5, height: 1.55, target: 1.5, lens: 85 },
  { code: 'ECU', ko: '익스트림 클로즈업', en: 'Extreme Close-Up', span: 0.16, height: 1.6, target: 1.57, lens: 100 },
];

export const SHOT_BY_CODE = Object.fromEntries(SHOT_PRESETS.map((s) => [s.code, s]));

export function uid(prefix = 'o') {
  return prefix + '_' + Math.random().toString(36).slice(2, 8);
}

export function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

export function deepClone(v) {
  return typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v));
}

export function defaultCamera() {
  return { lens: 50, az: 18, dist: 3.3, height: 1.45, targetY: 1.3, roll: 0 };
}

export function defaultLight() {
  return {
    keyAngle: -35, // degrees around the subject, 0 = camera side
    keyHeight: 42, // degrees above horizon
    keyIntensity: 3.0,
    keyColor: '#fff2df',
    rim: 1.15,
    ambient: 0.32,
  };
}

export function defaultObjects() {
  return [
    { id: 'm1', type: 'mannequin', x: 0, z: 0, rot: 0, scale: 1, pose: 'stand', y: 0, visible: true },
    { id: 'p1', type: 'pedestal', x: 0.55, z: 1.15, rot: 0, scale: 1, y: 0, visible: true },
    { id: 'd1', type: 'device', x: 0.55, z: 1.15, rot: 0, scale: 1.6, y: 0.9, visible: true },
    { id: 'r1', type: 'mirror', x: 0.12, z: -1.5, rot: 0, scale: 1, y: 0, visible: true },
    { id: 'k1', type: 'pillar', x: -2.5, z: -0.3, rot: 0, scale: 1, y: 0, visible: true },
  ];
}

export function defaultState() {
  return {
    aspect: '9:16',
    bg: '#000000',
    guides: true,
    showSafe: true,
    guideInclude: false,
    showGrid: true,
    hideHelpers: true,
    arrows: [], // 2D motion/camera arrows — annotation only, never touches the 3D scene
    camera: defaultCamera(),
    light: defaultLight(),
    objects: defaultObjects(),
  };
}

/* ------------------------------------------------------------ example project */

function scene(objects, camera, arrows = []) {
  const s = defaultState();
  s.objects = objects;
  s.camera = Object.assign(defaultCamera(), camera);
  s.arrows = arrows;
  return s;
}

export function exampleCuts() {
  const prop = { id: 'demo-prop', type: 'device', x: 0, z: 0, rot: 22, scale: 1, y: 0.9, visible: true };
  const stand = { id: 'demo-stand', type: 'pedestal', x: 0, z: 0, rot: 0, scale: 1, y: 0, visible: true };
  const actor = { id: 'demo-actor', type: 'mannequin', x: -0.8, z: -0.1, rot: 25, scale: 1, pose: 'stand', y: 0, visible: true };
  return [
    { id: 'demo-a', label: 'A1', sample: true, title: '와이드 · 공간과 인물 배치', seconds: 3,
      dialogue: '', image: null, state: scene([stand, prop, actor], { lens: 35, az: 25, dist: 3, height: 1.4, targetY: 0.95 }) },
    { id: 'demo-b', label: 'A2', sample: true, title: '미디엄 · 카메라 좌우 비교', seconds: 3,
      dialogue: '', image: null, state: scene([stand, prop, actor], { lens: 50, az: -20, dist: 2.8, height: 1.6, targetY: 1.05 }, [{id:'demo-arrow', kind:'pan-r', x:0.5, y:0.75, rot:0, len:0.45}]) },
    { id: 'demo-c', label: 'A3', sample: true, title: '클로즈업 · 소품과 그림자', seconds: 3,
      dialogue: '', image: null, state: scene([stand, prop], { lens: 85, az: 40, dist: 1.6, height: 1.22, targetY: 1.0 }) },
  ];
}

export function defaultProject() {
  return {
    version: 1,
    name: 'Camera Study — 9s',
    brand: 'Storyboard Studio',
    scCode: '010', // Scene number in the storyboard header
    ui: { panel: true, arrows: true },
    sample: true, // Built-in demonstration only
    createdAt: new Date().toISOString(),
    cuts: exampleCuts(),
    state: defaultState(),
  };
}
