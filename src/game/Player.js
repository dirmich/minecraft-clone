import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const GRAVITY = 18;
const JUMP_FORCE = 7;
const MOVE_SPEED = 6;
const PLAYER_HEIGHT = 1.7;

export default function Player() {
  const { camera } = useThree();
  const keys = useRef({});
  const velocity = useRef(0);

  useEffect(() => {
    camera.position.set(6, 5, 9);
    camera.lookAt(0, 1, 0);

    const onKeyDown = (event) => {
      keys.current[event.code] = true;
    };
    const onKeyUp = (event) => {
      keys.current[event.code] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [camera]);

  useFrame((_, delta) => {
    const forward = Number(Boolean(keys.current.KeyW)) - Number(Boolean(keys.current.KeyS));
    const side = Number(Boolean(keys.current.KeyD)) - Number(Boolean(keys.current.KeyA));
    const move = new THREE.Vector3(side, 0, -forward);

    if (move.lengthSq()) {
      move.normalize().multiplyScalar(MOVE_SPEED * delta).applyEuler(camera.rotation);
      camera.position.x += move.x;
      camera.position.z += move.z;
    }

    velocity.current -= GRAVITY * delta;
    if (keys.current.Space && camera.position.y <= PLAYER_HEIGHT + 0.05) {
      velocity.current = JUMP_FORCE;
    }

    camera.position.y += velocity.current * delta;
    if (camera.position.y < PLAYER_HEIGHT) {
      camera.position.y = PLAYER_HEIGHT;
      velocity.current = 0;
    }
  });

  return null;
}
