/** Pixel-art cover for the offline shooting game. Each character is one square. */
const SPRITES = {
  invader: ['..#..#..', '.######.', '##.##.##', '########', '.#.##.#.', '#......#'],
  ship: ['...#...', '..###..', '..###..', '.#####.', '#######', '##.#.##'],
};

const INVADERS = [0, 1, 2, 3, 4].flatMap((column) => [0, 1].map((row) => ({ x: 26 + column * 23, y: 14 + row * 14 })));
const SHOTS = [
  { x: 80, y: 46 },
  { x: 80, y: 57 },
  { x: 57, y: 50 },
];

function Sprite({ rows, x, y, className }: { rows: string[]; x: number; y: number; className: string }) {
  return (
    <g className={className}>
      {rows.flatMap((row, rowIndex) =>
        [...row].map((pixel, columnIndex) =>
          pixel === '#' ? (
            <rect key={`${rowIndex}-${columnIndex}`} x={x + columnIndex} y={y + rowIndex} width="1.02" height="1.02" />
          ) : null
        )
      )}
    </g>
  );
}

export default function ShooterArt() {
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full" role="img" aria-label="Pixel art of a spaceship shooting at invaders">
      <rect width="160" height="100" fill="#07080c" />
      {INVADERS.filter((invader) => !(invader.x === 72 && invader.y === 28)).map((invader) => (
        <Sprite key={`${invader.x}-${invader.y}`} rows={SPRITES.invader} {...invader} className="fill-white/70" />
      ))}
      {SHOTS.map((shot) => (
        <rect key={`${shot.x}-${shot.y}`} {...shot} width="1" height="5" className="fill-accent" />
      ))}
      <Sprite rows={SPRITES.ship} x={77} y={78} className="fill-accent" />
    </svg>
  );
}
