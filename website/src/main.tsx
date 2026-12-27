import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'atexcomp/style.css';
import './index.css';
import { ThemeProvider } from 'atexcomp';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);