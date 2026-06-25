import { BLOCK_TYPES } from '../game/blockTypes';

export default function Hud({ locked, selectedBlock, onSelectBlock }) {
  return (
    <div className="hud">
      <div className="crosshair" />

      <section className="panel">
        <h1>Minecraft Clone</h1>
        <p>{locked ? 'WASD / Space / Mouse' : 'Click the world to play'}</p>
        <p>Left click breaks. Right click places.</p>
      </section>

      <nav className="hotbar" aria-label="Block type">
        {Object.entries(BLOCK_TYPES).map(([key, block]) => (
          <button
            key={key}
            className={key === selectedBlock ? 'slot active' : 'slot'}
            onClick={() => onSelectBlock(key)}
            type="button"
            title={block.label}
          >
            <span style={{ background: block.preview }} />
          </button>
        ))}
      </nav>
    </div>
  );
}
