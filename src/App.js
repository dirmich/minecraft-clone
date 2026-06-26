import { Canvas } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Hud from './components/Hud';
import { BLOCK_TYPES } from './game/blockTypes';
import World from './game/World';

export default function App() {
  const [locked, setLocked] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState('grass');
  const blockKeys = useMemo(() => Object.keys(BLOCK_TYPES), []);

  useEffect(() => {
    const selectByInput = (event) => {
      if (event.type === 'keydown' && /^Digit[1-9]$/.test(event.code)) {
        const block = blockKeys[Number(event.code.slice(5)) - 1];
        if (block) setSelectedBlock(block);
      }

      if (event.type === 'wheel') {
        setSelectedBlock((current) => {
          const index = blockKeys.indexOf(current);
          const next = index + Math.sign(event.deltaY);
          return blockKeys[(next + blockKeys.length) % blockKeys.length];
        });
      }
    };

    window.addEventListener('keydown', selectByInput);
    window.addEventListener('wheel', selectByInput, { passive: true });
    return () => {
      window.removeEventListener('keydown', selectByInput);
      window.removeEventListener('wheel', selectByInput);
    };
  }, [blockKeys]);

  return (
    <main className="game">
      <Canvas
        shadows
        camera={{ fov: 75, position: [6, 5, 9] }}
        onContextMenu={(event) => event.preventDefault()}
      >
        <World
          selectedBlock={selectedBlock}
          onLockChange={setLocked}
        />
      </Canvas>

      <Hud
        locked={locked}
        selectedBlock={selectedBlock}
        onSelectBlock={setSelectedBlock}
      />
    </main>
  );
}
