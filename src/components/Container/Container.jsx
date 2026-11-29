import styles from './Container.module.css';

/**
 * Container único do site: max-width 1200px e padding lateral 48 / 32 / 20px.
 */
export default function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`${styles.container} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
