import { BLOCK_TYPES } from './blockTypes';

export default function Block({ block, onBreak, onPlace }) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={block.position}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (event.button === 0) onBreak(block.id);
        if (event.button === 2) onPlace(block.position, event.face.normal);
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      {BLOCK_TYPES[block.type].materials.map((color, index) => (
        <meshStandardMaterial key={index} attach={`material-${index}`} color={color} />
      ))}
    </mesh>
  );
}
