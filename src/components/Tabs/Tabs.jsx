import { useId, useRef, useState } from 'react';
import styles from './Tabs.module.css';

/**
 * Abas acessíveis (padrão WAI-ARIA "tabs").
 * Teclado: ← → trocam de aba, Home/End vão para a primeira/última.
 * @param {{ id: string, label: string, icon?: Function, content: React.ReactNode }[]} tabs
 */
export default function Tabs({ tabs, label }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const baseId = useId();

  const select = (index) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e) => {
    const last = tabs.length - 1;
    const keys = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <div className={styles.tabs}>
      <div className={styles.tabListWrapper}>
        <div role="tablist" aria-label={label} className={styles.tabList} onKeyDown={onKeyDown}>
          {tabs.map(({ id, label: tabLabel, icon: Icon }, i) => (
            <button
              key={id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${id}`}
              aria-selected={active === i}
              aria-controls={`${baseId}-panel-${id}`}
              tabIndex={active === i ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(i)}
            >
              {Icon && <Icon size={18} aria-hidden="true" />}
              {tabLabel}
            </button>
          ))}
        </div>
      </div>

      {tabs.map(({ id, content }, i) => (
        <div
          key={id}
          role="tabpanel"
          id={`${baseId}-panel-${id}`}
          aria-labelledby={`${baseId}-tab-${id}`}
          hidden={active !== i}
          tabIndex={0}
          className={styles.panel}
        >
          {active === i && content}
        </div>
      ))}
    </div>
  );
}
