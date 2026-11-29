import styles from './Backdrop.module.css';

/**
 * Fundo decorativo das páginas: grade sutil + brilhos desfocados opcionais.
 * @param {{ color: string, className?: string }[]} glows
 */
export default function Backdrop({ glows = [] }) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.grid} />
      {glows.map((glow, i) => (
        <div
          key={i}
          className={`${styles.glow} ${styles[`glow${i + 1}`]}`}
          style={{ '--glow-color': glow.color }}
        />
      ))}
    </div>
  );
}
