import { materialSet, pixelTexture } from './textures';

const dirt = ['#6b3f22', '#7d4d2a', '#8a5835', '#5a341d'];
const grass = ['#4c9f35', '#5dbb3f', '#3f852d', '#70ca4c'];
const stone = ['#6d6d6d', '#808080', '#929292', '#555'];
const wood = ['#7a431d', '#9a5a29', '#b47335', '#5d3218'];
const leaves = ['#1f6f2c', '#2e8b3a', '#3fa34d', '#195b24'];
const sand = ['#d5bd70', '#e2cd87', '#c8ad62', '#b99d55'];

export const BLOCK_TYPES = {
  grass: {
    label: 'Grass',
    preview: '#5fbe42',
    materials: materialSet({ side: dirt, top: grass, bottom: dirt, band: '#55aa39' }),
  },
  dirt: {
    label: 'Dirt',
    preview: '#7a4a2b',
    materials: materialSet({ side: dirt }),
  },
  stone: {
    label: 'Stone',
    preview: '#858585',
    materials: materialSet({ side: stone }),
  },
  wood: {
    label: 'Wood',
    preview: '#9a622f',
    materials: materialSet({ side: wood, top: ['#6b3c1c', '#8a5429', '#ad743f'] }),
  },
  leaves: {
    label: 'Leaves',
    preview: '#2f8f3a',
    materials: materialSet({ side: leaves }),
  },
  sand: {
    label: 'Sand',
    preview: '#d5bd70',
    materials: materialSet({ side: sand }),
  },
  water: {
    label: 'Water',
    preview: '#3f8fdd',
    materials: Array.from({ length: 6 }, () => ({
      map: pixelTexture(['#2d77c7', '#3f8fdd', '#58a7f2']),
      transparent: true,
      opacity: 0.66,
      roughness: 0.35,
    })),
  },
};
