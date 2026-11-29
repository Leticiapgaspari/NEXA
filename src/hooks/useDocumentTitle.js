import { useEffect } from 'react';

const DEFAULT_TITLE = 'NEXA · Descubra sua carreira em tecnologia';

/** Define o <title> da aba enquanto a página estiver aberta. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · NEXA` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
