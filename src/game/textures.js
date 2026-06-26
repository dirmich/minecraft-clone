import * as THREE from 'three';

const SIZE = 16;

export function pixelTexture(colors, bandColor) {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext('2d');

  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      const index = Math.abs((x * 17 + y * 31 + x * y * 7) % colors.length);
      context.fillStyle = bandColor && y < 4 ? bandColor : colors[index];
      context.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function materialSet({ side, top = side, bottom = side, band }) {
  return [
    { map: pixelTexture(side, band), roughness: 1 },
    { map: pixelTexture(side, band), roughness: 1 },
    { map: pixelTexture(top), roughness: 1 },
    { map: pixelTexture(bottom), roughness: 1 },
    { map: pixelTexture(side, band), roughness: 1 },
    { map: pixelTexture(side, band), roughness: 1 },
  ];
}
