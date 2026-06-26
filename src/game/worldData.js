export const WORLD_SIZE = 24;

const keyOf = (position) => position.join(',');

export function createWorld() {
  const blocks = [];
  const occupied = new Set();

  const add = (position, type) => {
    const id = keyOf(position);
    if (occupied.has(id)) return;
    occupied.add(id);
    blocks.push(block(position, type));
  };

  for (let x = -WORLD_SIZE / 2; x < WORLD_SIZE / 2; x += 1) {
    for (let z = -WORLD_SIZE / 2; z < WORLD_SIZE / 2; z += 1) {
      const height = terrainHeight(x, z);
      const top = Math.max(0, height);
      const nearWater = x > 5 && z > 2;
      add([x, top, z], nearWater ? 'sand' : 'grass');

      for (let y = top - 1; y >= -2; y -= 1) {
        add([x, y, z], y < -1 ? 'stone' : 'dirt');
      }

      if (nearWater) add([x, top + 1, z], 'water');
    }
  }

  addTree(add, [-7, terrainHeight(-7, -4) + 1, -4]);
  addTree(add, [3, terrainHeight(3, -6) + 1, -6]);
  addTree(add, [-2, terrainHeight(-2, 5) + 1, 5]);
  addStonePile(add, [2, terrainHeight(2, -2) + 1, -2]);

  return blocks;
}

export function block(position, type) {
  return { id: keyOf(position), position, type };
}

function terrainHeight(x, z) {
  return Math.floor(
    Math.sin(x * 0.45) * 1.2 +
    Math.cos(z * 0.4) * 1.2 +
    Math.sin((x + z) * 0.2)
  );
}

function addTree(add, [x, y, z]) {
  add([x, y, z], 'wood');
  add([x, y + 1, z], 'wood');
  add([x, y + 2, z], 'wood');

  for (let dx = -1; dx <= 1; dx += 1) {
    for (let dz = -1; dz <= 1; dz += 1) {
      add([x + dx, y + 3, z + dz], 'leaves');
    }
  }

  add([x, y + 4, z], 'leaves');
}

function addStonePile(add, [x, y, z]) {
  add([x, y, z], 'stone');
  add([x + 1, y, z], 'stone');
  add([x, y + 1, z], 'stone');
}
