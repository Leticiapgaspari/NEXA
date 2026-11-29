import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import styles from './ProfilePreview.module.css';

/**
 * Prévia de um perfil em um <dialog> modal.
 * O <dialog> nativo cuida do foco, da tecla Esc e do fundo inerte.
 */
export default function ProfilePreview({ profile, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (profile && !dialog.open) dialog.showModal();
    if (!profile && dialog.open) dialog.close();
  }, [profile]);

  // fecha ao clicar no fundo escurecido (fora do conteúdo)
  const handleClick = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  const Icon = profile?.icon;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onClose}
      onClick={handleClick}
      aria-labelledby="preview-title"
      style={profile ? { '--profile-color': profile.color } : undefined}
    >
      {profile && (
        <div className={styles.content}>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current.close()}
            aria-label="Fechar prévia"
          >
            <X size={20} />
          </button>

          <div className={styles.header}>
            <span className={styles.icon} aria-hidden="true">
              <Icon size={28} />
            </span>
            <div>
              <p className={styles.eyebrow}>Prévia do perfil</p>
              <h2 id="preview-title" className={styles.title}>{profile.title}</h2>
              <p className={styles.subtitle}>{profile.subtitle}</p>
            </div>
          </div>

          <p className={styles.superpower}>
            <strong>Superpoder:</strong> {profile.welcome.superpower}
          </p>

          <h3 className={styles.listTitle}>No dia a dia</h3>
          <ul className={styles.list}>
            {profile.dailyTasks.slice(0, 4).map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Link to="/questionario" className={styles.btnPrimary}>
              Descobrir se é o meu perfil
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
