import React from 'react';
import ReactDOM from 'react-dom/client';
// Schriften liegen im eigenen Bündel (keine Anfrage an Google im Browser):
// Newsreader für Überschriften, Atkinson Hyperlegible Next für gut lesbaren Text, Courier Prime für kleine Zeilen.
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/atkinson-hyperlegible-next/wght.css';
import '@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css';
import '@fontsource/courier-prime/latin-400.css';
import '@fontsource/courier-prime/latin-700.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
