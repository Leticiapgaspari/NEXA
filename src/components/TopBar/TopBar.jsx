import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Container from '../Container/Container';
import NexaLogo from '../NexaLogo/NexaLogo';
import styles from './TopBar.module.css';

/**
 * Header compacto das páginas internas (questionário e resultado):
 * link de volta à esquerda e o logo à direita.
 */
export default function TopBar({ backTo = '/', backLabel = 'Início' }) {
  return (
    <header className={styles.topBar}>
      <Container className={styles.inner}>
        <Link to={backTo} className={styles.back}>
          <ArrowLeft size={18} aria-hidden="true" />
          {backLabel}
        </Link>
        <Link to="/" aria-label="NEXA, página inicial">
          <NexaLogo size="sm" />
        </Link>
      </Container>
    </header>
  );
}
