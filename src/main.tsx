import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.tsx'
import AuthProvider from './Authentication/AuthProvider.tsx'
import { store } from './Store/store'
import { PermifyProvider } from './Common/Components/Permify'

const render = () =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Provider store={store}>
        <AuthProvider>
          <PermifyProvider>
            <App />
          </PermifyProvider>
        </AuthProvider>
      </Provider>
    </StrictMode>,
  )

// The DEV check keeps the example API out of production builds
if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCKS !== 'false') {
  void import('./Mocks/browser')
    .then(({ worker }) => worker.start({ onUnhandledRequest: 'bypass' }))
    .then(render)
} else {
  render()
}
