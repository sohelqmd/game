import snakesAndLadders from "../data/snakesandladders";
import { getCellCenter } from "../utils/boardUtils";



const drawLadder = (start: any, end: any) => {
  const steps = 4;
  const dx = (end.x - start.x) / (steps + 1);
  const dy = (end.y - start.y) / (steps + 1);
  const railDistance = 8;

  return (
    <g>
      {/* Left rail */}
      <line
        x1={start.x - railDistance}
        y1={start.y}
        x2={end.x - railDistance}
        y2={end.y}
        stroke="#6b4423"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Right rail */}
      <line
        x1={start.x + railDistance}
        y1={start.y}
        x2={end.x + railDistance}
        y2={end.y}
        stroke="#6b4423"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Rungs - starting from first step (not at start) */}
      {[...Array(steps)].map((_, i) => {
        const x1 = start.x - railDistance + dx * (i + 1);
        const y1 = start.y + dy * (i + 1);
        const x2 = start.x + railDistance + dx * (i + 1);
        const y2 = start.y + dy * (i + 1);

        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#8b6f47"
            strokeWidth={2}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

const drawSnake = (start: any, end: any) => {
  // Calculate direction
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const angle = Math.atan2(dy, dx);

  // Create smooth wavy snake path
  const waveAmount = 25;
  const control1X = start.x + dx * 0.33 + Math.sin(angle + Math.PI / 2) * waveAmount;
  const control1Y = start.y + dy * 0.33 + Math.cos(angle + Math.PI / 2) * waveAmount;
  const control2X = start.x + dx * 0.67 + Math.sin(angle - Math.PI / 2) * waveAmount;
  const control2Y = start.y + dy * 0.67 + Math.cos(angle - Math.PI / 2) * waveAmount;

  // Create defs for gradient
  const gradientId = `snakeGradient-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00ff00" />
          <stop offset="50%" stopColor="#00cc00" />
          <stop offset="100%" stopColor="#008800" />
        </linearGradient>
      </defs>

      {/* Main snake body - outer shadow */}
      <path
        d={`M ${start.x} ${start.y}
            C ${control1X} ${control1Y},
              ${control2X} ${control2Y},
              ${end.x} ${end.y}`}
        stroke="#003300"
        strokeWidth={10}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.3}
      />

      {/* Main snake body - gradient fill */}
      <path
        d={`M ${start.x} ${start.y}
            C ${control1X} ${control1Y},
              ${control2X} ${control2Y},
              ${end.x} ${end.y}`}
        stroke={`url(#${gradientId})`}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Body highlight */}
      <path
        d={`M ${start.x} ${start.y}
            C ${control1X} ${control1Y},
              ${control2X} ${control2Y},
              ${end.x} ${end.y}`}
        stroke="#66ff00"
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.6}
      />

      {/* Snake head - bulbous */}
      <ellipse
        cx={start.x}
        cy={start.y}
        rx={8}
        ry={10}
        fill="#00ff00"
        transform={`rotate(${(angle * 180) / Math.PI} ${start.x} ${start.y})`}
      />

      {/* Head darker shade */}
      <ellipse
        cx={start.x}
        cy={start.y}
        rx={8}
        ry={10}
        fill="#003300"
        opacity={0.4}
        transform={`rotate(${(angle * 180) / Math.PI} ${start.x} ${start.y})`}
      />

      {/* Head highlight shine */}
      <ellipse
        cx={start.x + Math.cos(angle) * 2}
        cy={start.y + Math.sin(angle) * 2}
        rx={4}
        ry={6}
        fill="#66ff00"
        opacity={0.8}
        transform={`rotate(${(angle * 180) / Math.PI} ${start.x} ${start.y})`}
      />

      {/* Left eye */}
      <circle
        cx={start.x + Math.cos(angle - 0.7) * 4}
        cy={start.y + Math.sin(angle - 0.7) * 4}
        r={2.5}
        fill="#ffffff"
      />
      <circle
        cx={start.x + Math.cos(angle - 0.7) * 4}
        cy={start.y + Math.sin(angle - 0.7) * 4}
        r={1.5}
        fill="#000000"
      />
      <circle
        cx={start.x + Math.cos(angle - 0.7) * 4 + 0.8}
        cy={start.y + Math.sin(angle - 0.7) * 4 - 0.5}
        r={0.6}
        fill="#ffffff"
      />

      {/* Right eye */}
      <circle
        cx={start.x + Math.cos(angle + 0.7) * 4}
        cy={start.y + Math.sin(angle + 0.7) * 4}
        r={2.5}
        fill="#ffffff"
      />
      <circle
        cx={start.x + Math.cos(angle + 0.7) * 4}
        cy={start.y + Math.sin(angle + 0.7) * 4}
        r={1.5}
        fill="#000000"
      />
      <circle
        cx={start.x + Math.cos(angle + 0.7) * 4 + 0.8}
        cy={start.y + Math.sin(angle + 0.7) * 4 - 0.5}
        r={0.6}
        fill="#ffffff"
      />

      {/* Mouth line */}
      <line
        x1={start.x + Math.cos(angle) * 10}
        y1={start.y + Math.sin(angle) * 10}
        x2={start.x + Math.cos(angle) * 14}
        y2={start.y + Math.sin(angle) * 14}
        stroke="#003300"
        strokeWidth={1}
      />

      {/* Tail taper */}
      <circle cx={end.x} cy={end.y} r={2} fill="#008800" />
      <circle cx={end.x} cy={end.y} r={1} fill="#00ff00" />
    </>
  );
};


function Connections() {
  return (
    <svg
      width={500}
      height={500}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
    >
      {Object.entries(snakesAndLadders).map(([from, to]) => {
        const start = getCellCenter(Number(from));
        const end = getCellCenter(Number(to));

        const isLadder = Number(from) < Number(to);

        return (
          <g key={from}>
            {isLadder ? drawLadder(start, end) : drawSnake(start, end)}
          </g>
        );
      })}
    </svg>
  );
}

export default Connections;
