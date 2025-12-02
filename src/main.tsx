import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App.tsx';
import { store } from './store/store';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <div id="game-container" style={{ height: '75%', width: '75%' }}>
        <App />
      </div>
    </Provider>
  </StrictMode>,
);
