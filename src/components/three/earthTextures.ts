import * as THREE from 'three';

type LngLat = [number, number];

// Simplified accurate world landmass polygons in [lng, lat]
const CONTINENTS: { coords: LngLat[]; biome: 'green' | 'arid' | 'ice' }[] = [
  // North America
  {
    biome: 'green',
    coords: [
      [-168, 65], [-160, 71], [-135, 70], [-115, 74], [-95, 74], [-80, 70],
      [-65, 62], [-55, 52], [-66, 44], [-75, 35], [-81, 25], [-83, 30],
      [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-84, 10], [-78, 8],
      [-85, 11], [-94, 15], [-105, 20], [-110, 24], [-117, 32], [-124, 40],
      [-125, 49], [-135, 57], [-150, 60], [-162, 55],
    ],
  },
  // Greenland
  {
    biome: 'ice',
    coords: [
      [-52, 60], [-42, 60], [-22, 70], [-18, 81], [-45, 83], [-68, 77], [-56, 68],
    ],
  },
  // South America
  {
    biome: 'green',
    coords: [
      [-78, 9], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -15],
      [-41, -22], [-48, -28], [-54, -34], [-62, -40], [-67, -50], [-70, -55],
      [-75, -50], [-72, -38], [-71, -20], [-77, -12], [-81, -5], [-79, 2],
    ],
  },
  // Europe
  {
    biome: 'green',
    coords: [
      [-9, 37], [-9, 43], [-2, 43], [-5, 48], [2, 51], [8, 54], [6, 61],
      [15, 69], [28, 71], [42, 67], [58, 69], [60, 55], [45, 48], [38, 45],
      [29, 41], [24, 38], [16, 38], [12, 43], [8, 44], [3, 42], [-5, 36],
    ],
  },
  // UK & Ireland
  {
    biome: 'green',
    coords: [
      [-6, 50], [1, 51], [0, 56], [-5, 58], [-8, 54],
    ],
  },
  // Africa
  {
    biome: 'arid',
    coords: [
      [-6, 36], [10, 37], [25, 32], [33, 31], [38, 22], [43, 12], [51, 12],
      [48, 4], [41, -2], [40, -11], [35, -24], [28, -33], [18, -35],
      [14, -22], [12, -12], [9, 4], [2, 6], [-8, 5], [-17, 15], [-16, 24], [-9, 32],
    ],
  },
  // Madagascar
  {
    biome: 'green',
    coords: [[44, -25], [47, -25], [50, -13], [47, -14], [44, -20]],
  },
  // Asia (including Middle East, India, China, SE Asia, Siberia)
  {
    biome: 'green',
    coords: [
      [28, 41], [36, 37], [35, 31], [44, 13], [59, 22], [56, 26], [50, 29],
      [58, 25], [67, 24], [72, 20], [77, 8], [80, 13], [86, 20], [92, 21],
      [97, 16], [100, 13], [104, 2], [104, 10], [109, 13], [107, 21], [116, 23],
      [122, 31], [120, 38], [127, 36], [129, 41], [136, 45], [142, 54], [156, 51],
      [163, 60], [178, 66], [170, 70], [140, 73], [105, 77], [75, 73], [60, 69],
      [58, 55], [45, 48], [38, 45],
    ],
  },
  // Sri Lanka
  {
    biome: 'green',
    coords: [[79.7, 9.7], [81.8, 7.6], [81.1, 6.0], [79.8, 6.9]],
  },
  // Japan
  {
    biome: 'green',
    coords: [[130, 32], [136, 34], [141, 38], [145, 44], [140, 42], [135, 36]],
  },
  // Sumatra & Java & Borneo (SE Asia archipelago)
  {
    biome: 'green',
    coords: [[95, 5], [105, -6], [114, -8], [106, -3], [98, 2]],
  },
  {
    biome: 'green',
    coords: [[109, 1], [117, 6], [118, -3], [111, -3]],
  },
  // Australia
  {
    biome: 'arid',
    coords: [
      [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [149, -20],
      [153, -28], [150, -37], [141, -38], [135, -34], [128, -32], [115, -34], [113, -26],
    ],
  },
  // Antarctica
  {
    biome: 'ice',
    coords: [
      [-180, -72], [-120, -74], [-60, -65], [-30, -73], [30, -70],
      [90, -68], [150, -71], [180, -72], [180, -90], [-180, -90],
    ],
  },
];

function drawPolygon(
  ctx: CanvasRenderingContext2D,
  coords: LngLat[],
  width: number,
  height: number
) {
  ctx.beginPath();
  coords.forEach(([lng, lat], i) => {
    const x = ((lng + 180) / 360) * width;
    const y = ((90 - lat) / 180) * height;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
}

export function createEarthTextures() {
  const width = 2048;
  const height = 1024;

  // 1. Color / Albedo Canvas
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  // Realistic ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#1e4e79');
  oceanGrad.addColorStop(0.25, '#0369a1');
  oceanGrad.addColorStop(0.5, '#0284c7');
  oceanGrad.addColorStop(0.75, '#0369a1');
  oceanGrad.addColorStop(1, '#1e4e79');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle bathymetry latitude/longitude lines
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.12)';
  ctx.lineWidth = 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  for (let lng = -150; lng <= 150; lng += 30) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Coastal shelf glow
  ctx.save();
  ctx.shadowColor = 'rgba(56, 189, 248, 0.75)';
  ctx.shadowBlur = 18;
  CONTINENTS.forEach((c) => {
    drawPolygon(ctx, c.coords, width, height);
    ctx.fillStyle =
      c.biome === 'ice'
        ? '#f1f5f9'
        : c.biome === 'arid'
          ? '#65a30d'
          : '#16a34a';
    ctx.fill();
  });
  ctx.restore();

  // Landmass biome shading
  CONTINENTS.forEach((c) => {
    drawPolygon(ctx, c.coords, width, height);
    if (c.biome === 'ice') {
      ctx.fillStyle = '#f8fafc';
    } else if (c.biome === 'arid') {
      const grad = ctx.createLinearGradient(0, height * 0.2, 0, height * 0.8);
      grad.addColorStop(0, '#d97706');
      grad.addColorStop(0.45, '#ca8a04');
      grad.addColorStop(1, '#4d7c0f');
      ctx.fillStyle = grad;
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(0.25, '#15803d');
      grad.addColorStop(0.5, '#166534');
      grad.addColorStop(0.75, '#4d7c0f');
      grad.addColorStop(1, '#e2e8f0');
      ctx.fillStyle = grad;
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  // 2. Roughness Map (Oceans glossy = dark, Land matte = bright)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#383838'; // glossy ocean
  rCtx.fillRect(0, 0, width, height);
  CONTINENTS.forEach((c) => {
    drawPolygon(rCtx, c.coords, width, height);
    rCtx.fillStyle = '#d4d4d4'; // matte land
    rCtx.fill();
  });

  // 3. Soft Cloud Layer
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = 1024;
  cloudCanvas.height = 512;
  const cCtx = cloudCanvas.getContext('2d')!;
  cCtx.clearRect(0, 0, 1024, 512);
  for (let i = 0; i < 160; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 - Math.floor(Math.sin(i * 12.9898) * 43758.5453)) * 1024;
    const y = (Math.sin(i * 78.233) * 43758.5453 - Math.floor(Math.sin(i * 78.233) * 43758.5453)) * 512;
    const rx = 25 + (i % 45);
    const ry = 8 + (i % 16);
    const g = cCtx.createRadialGradient(x, y, 2, x, y, rx);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    cCtx.fillStyle = g;
    cCtx.beginPath();
    cCtx.ellipse(x, y, rx, ry, (i % 5) * 0.2, 0, Math.PI * 2);
    cCtx.fill();
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const cloudMap = new THREE.CanvasTexture(cloudCanvas);

  return { colorMap, roughnessMap, cloudMap };
}
