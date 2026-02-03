import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { loadFavorites } from './src/store/slices/favoritesSlice';
import { useAppLifecycle } from './src/hooks/useAppLifecycle';

function AppContent() {
  useEffect(() => {
    store.dispatch(loadFavorites());
  }, []);

  useAppLifecycle(
    () => store.dispatch(loadFavorites()),
    () => {}
  );

  return <AppNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
