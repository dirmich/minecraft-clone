import { PointerLockControls, Sky } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import Block from './Block';
import Player from './Player';
import { block, createWorld } from './worldData';

const keyOf = (position) => position.join(',');
const reach = 6;

export default function World({ selectedBlock, onLockChange }) {
  const { camera } = useThree();
  const groupRef = useRef();
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const initialBlocks = useMemo(createWorld, []);
  const [blocks, setBlocks] = useState(initialBlocks);

  const breakBlock = useCallback((id) => {
    setBlocks((current) => current.filter((item) => item.id !== id));
  }, []);

  const placeBlock = useCallback((position, normal) => {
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
  }, [selectedBlock]);

  useEffect(() => {
    const hitBlock = (event) => {
      if (event.target.closest?.('.hotbar')) return;
      if (event.button !== 0 && event.button !== 2) return;
      event.preventDefault();

      raycaster.setFromCamera({ x: 0, y: 0 }, camera);
      raycaster.far = reach;
      const hit = raycaster.intersectObjects(groupRef.current?.children ?? [], false)[0];
      if (!hit) return;

      const { blockId, position } = hit.object.userData;
      if (event.button === 0) breakBlock(blockId);
      if (event.button === 2) placeBlock(position, hit.face.normal);
    };

    window.addEventListener('mousedown', hitBlock);
    return () => window.removeEventListener('mousedown', hitBlock);
  }, [breakBlock, camera, placeBlock, raycaster]);

  return (
    <>
      <Sky sunPosition={[80, 40, 40]} />
      <color attach="background" args={['#7fc7ff']} />
      <fog attach="fog" args={['#7fc7ff', 18, 42]} />
      <ambientLight intensity={0.65} />
      <directionalLight
        castShadow
        intensity={1.2}
        position={[8, 14, 6]}
        shadow-mapSize={[1024, 1024]}
      />

      <group ref={groupRef}>
        {blocks.map((item) => (
          <Block key={item.id} block={item} />
        ))}
      </group>

      <Player />
      <PointerLockControls
        onLock={() => onLockChange(true)}
        onUnlock={() => onLockChange(false)}
      />
    </>
  );
}
