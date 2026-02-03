import { useEffect, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';

export const useAppLifecycle = (onForeground?: () => void, onBackground?: () => void) => {
  const appState = useRef(AppState.currentState);
  const isProcessing = useRef(false);

  const handleAppStateChange = useCallback((nextAppState: AppStateStatus) => {
    if (isProcessing.current) return;
    
    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      isProcessing.current = true;
      onForeground?.();
      setTimeout(() => { isProcessing.current = false; }, 100);
    } else if (appState.current === 'active' && nextAppState.match(/inactive|background/)) {
      isProcessing.current = true;
      onBackground?.();
      setTimeout(() => { isProcessing.current = false; }, 100);
    }
    appState.current = nextAppState;
  }, [onForeground, onBackground]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, [handleAppStateChange]);
};