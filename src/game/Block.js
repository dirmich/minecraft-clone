import { BLOCK_TYPES } from './blockTypes';

export default function Block({ block }) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={block.position}
      userData={{ blockId: block.id, position: block.position }}
    >
      <boxGeometry args={[1, 1, 1]} />
      {BLOCK_TYPES[block.type].materials.map((material, index) => (
        <meshStandardMaterial key={index} attach={`material-${index}`} {...material} />
      ))}
    </mesh>
  );
}
