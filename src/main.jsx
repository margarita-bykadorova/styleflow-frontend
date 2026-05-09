import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Modal from "react-modal";
import './index.css'
import App from './App.jsx'
import AuthContextProvider from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

Modal.setAppElement("#root");

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthContextProvider>
        <App />
      </AuthContextProvider>
    </ThemeProvider>
  </StrictMode>
)
