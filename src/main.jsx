import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { SessionProvider } from './context/SessionContext';
import { DemoProvider } from './context/DemoContext';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <DemoProvider>
        <SessionProvider>
          <App />
        </SessionProvider>
      </DemoProvider>
    </BrowserRouter>
  </React.StrictMode>
);
