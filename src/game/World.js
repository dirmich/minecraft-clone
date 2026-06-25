import { PointerLockControls, Sky } from '@react-three/drei';
import { useMemo, useState } from 'react';
import Block from './Block';
import Player from './Player';
import { block, createWorld } from './worldData';

const keyOf = (position) => position.join(',');

export default function World({ selectedBlock, onLockChange }) {
  const initialBlocks = useMemo(createWorld, []);
  const [blocks, setBlocks] = useState(initialBlocks);

  const breakBlock = (id) => {
    setBlocks((current) => current.filter((item) => item.id !== id));
  };

  const placeBlock = (position, normal) => {
    const nextPosition = [
      position[0] + normal.x,
      position[1] + normal.y,
      position[2] + normal.z,
    ];
    const nextId = keyOf(nextPosition);

    setBlocks((current) => {
      if (current.some((item) => item.id === nextId)) return current;
      return [...current, block(nextPosition, selectedBlock)];
    });
  };

  return (
    <>
      <Sky sunPosition={[80, 40, 40]} />
      <color attach="background" args={['#7fc7ff']} />
      <ambientLight intensity={0.65} />
      <directionalLight
        castShadow
        intensity={1.2}
        position={[8, 14, 6]}
        shadow-mapSize={[1024, 1024]}
      />

      {blocks.map((item) => (
        <Block
          key={item.id}
          block={item}
          onBreak={breakBlock}
          onPlace={placeBlock}
        />
      ))}

      <Player />
      <PointerLockControls
        onLock={() => onLockChange(true)}
        onUnlock={() => onLockChange(false)}
      />
    </>
  );
}
