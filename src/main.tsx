import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { test } from '@utils/test'
import App from './App.tsx'
import './styles/index.css'

console.log(test())
console.log(import.meta.env.VITE_API_BASE_URL)
if (__DEV__) {
  console.log('__DEV__: ', __DEV__)
  console.log('__APP_VERSION__: ', __APP_VERSION__)
}
fetch('/api/user')
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />,
  </StrictMode>,
)
