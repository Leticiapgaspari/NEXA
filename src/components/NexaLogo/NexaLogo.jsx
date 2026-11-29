import { useId } from 'react';
import styles from './NexaLogo.module.css';

// Marca: constelação de nós conectados (nó central em destaque).
const NODES = [
  [6, 12], [18, 4], [32, 9], [13, 21], [26, 20], [36, 24], [7, 32], [20, 35], [31, 33],
];
const CENTER = 4;
const EDGES = [
  [0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [2, 5], [3, 4],
  [4, 5], [3, 6], [3, 7], [4, 7], [4, 8], [5, 8], [6, 7], [7, 8],
];

// Logotipo "NEXA" desenhado com traços (não depende de fonte).
// As letras ocupam a faixa y 11–29; o clipPath corta as pontas dos ângulos agudos
// para que topo e base fiquem retos.
const WORDMARK = [
  'M53.5 29V11l11 18V11', // N
  'M75.5 11v18M75.5 12.7H86M75.5 27.3H86M75.5 20H84', // E
  'M93 11l14 18M107 11L93 29', // X
  'M114 29l8-18 8 18M117.6 22.5h8.8', // A
].join('');
const BAND = { y: 11, height: 18 };

const HEIGHTS = { sm: 28, md: 36, lg: 48 };

/**
 * Logo do NEXA em SVG.
 * @param {'sm'|'md'|'lg'} size  altura: 28 / 36 / 48px
 * @param {'full'|'mark'} variant  logo completo ou só a marca
 */
export default function NexaLogo({ size = 'md', variant = 'full', className = '' }) {
  const clipId = useId();
  const height = HEIGHTS[size] ?? HEIGHTS.md;
  const width = variant === 'mark' ? 40 : 132;

  return (
    <svg
      className={`${styles.logo} ${className}`.trim()}
      viewBox={`0 0 ${width} 40`}
      height={height}
      width={(height / 40) * width}
      role="img"
      aria-label="NEXA"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className={styles.edges}>
        {EDGES.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
        ))}
      </g>
      <g className={styles.nodes}>
        {NODES.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === CENTER ? 3.4 : 2.2}
            className={i === CENTER ? styles.centerNode : undefined}
          />
        ))}
      </g>
      {variant === 'full' && (
        <>
          <clipPath id={clipId}>
            <rect x="48" y={BAND.y} width="86" height={BAND.height} />
          </clipPath>
          <path className={styles.wordmark} d={WORDMARK} clipPath={`url(#${clipId})`} />
        </>
      )}
    </svg>
  );
}
