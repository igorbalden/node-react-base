import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthState } from './context/authContext';
import { SpinnerState } from './context/SpinnerContextProvider';
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthState>
      <SpinnerState>
        <App />
      </SpinnerState>
    </AuthState>
  </StrictMode>,
)
