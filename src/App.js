import { Canvas } from '@react-three/fiber';
import { useState } from 'react';
import './App.css';
import Hud from './components/Hud';
import World from './game/World';

export default function App() {
  const [locked, setLocked] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState('grass');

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
