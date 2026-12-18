import { useEffect } from 'react';

/**
 * Invokes `onClose` when the user presses Escape while an overlay or dialog is open.
 */
export function useEscapeKey(isActive: boolean, onClose: () => void): void {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, onClose]);
}
