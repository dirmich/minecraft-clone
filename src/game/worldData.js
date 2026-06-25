export const WORLD_SIZE = 18;

const keyOf = (position) => position.join(',');

export function createWorld() {
  const blocks = [];

  for (let x = -WORLD_SIZE / 2; x < WORLD_SIZE / 2; x += 1) {
    for (let z = -WORLD_SIZE / 2; z < WORLD_SIZE / 2; z += 1) {
      const hill = Math.max(0, 1 - Math.floor((Math.abs(x + 3) + Math.abs(z - 2)) / 4));
      const y = hill;
      blocks.push(block([x, y, z], 'grass'));

      if ((x + z) % 7 === 0) {
        blocks.push(block([x, y - 1, z], 'dirt'));
      }
    }
  }

  addTree(blocks, [-5, 1, -3]);
  addTree(blocks, [4, 1, 2]);
  addStonePile(blocks, [2, 1, -5]);

  return blocks;
}

export function block(position, type) {
  return { id: keyOf(position), position, type };
}

function addTree(blocks, [x, y, z]) {
  blocks.push(block([x, y, z], 'wood'));
  blocks.push(block([x, y + 1, z], 'wood'));
  blocks.push(block([x, y + 2, z], 'wood'));

  for (let dx = -1; dx <= 1; dx += 1) {
    for (let dz = -1; dz <= 1; dz += 1) {
      blocks.push(block([x + dx, y + 3, z + dz], 'leaves'));
    }
  }

  blocks.push(block([x, y + 4, z], 'leaves'));
}

function addStonePile(blocks, [x, y, z]) {
  blocks.push(block([x, y, z], 'stone'));
  blocks.push(block([x + 1, y, z], 'stone'));
  blocks.push(block([x, y + 1, z], 'stone'));
}
