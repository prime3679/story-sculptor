import { useEffect } from 'react';

export function useKeyboard(handlers: {
  onGetFeedback?: () => void;
  onDreaming?: () => void;
  onSave?: () => void;
  onPrevScene?: () => void;
  onNextScene?: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const cmdOrCtrl = isMac ? e.metaKey : e.ctrlKey;

      // Cmd/Ctrl + Enter: Get Feedback
      if (cmdOrCtrl && e.key === 'Enter' && handlers.onGetFeedback) {
        e.preventDefault();
        handlers.onGetFeedback();
      }

      // Cmd/Ctrl + Shift + D: Dreaming mode
      if (cmdOrCtrl && e.shiftKey && e.key === 'd' && handlers.onDreaming) {
        e.preventDefault();
        handlers.onDreaming();
      }

      // Cmd/Ctrl + S: Save
      if (cmdOrCtrl && e.key === 's' && handlers.onSave) {
        e.preventDefault();
        handlers.onSave();
      }

      // Cmd/Ctrl + [: Previous scene
      if (cmdOrCtrl && e.key === '[' && handlers.onPrevScene) {
        e.preventDefault();
        handlers.onPrevScene();
      }

      // Cmd/Ctrl + ]: Next scene
      if (cmdOrCtrl && e.key === ']' && handlers.onNextScene) {
        e.preventDefault();
        handlers.onNextScene();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
