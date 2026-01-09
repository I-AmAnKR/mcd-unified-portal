import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { registerServiceWorker, setupOnlineListeners, showOfflineIndicator, hideOfflineIndicator } from './utils/pwa'

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        registerServiceWorker()
    })
}

// Setup online/offline listeners
setupOnlineListeners(
    () => {
        hideOfflineIndicator()
        console.log('✅ Application is online')
    },
    () => {
        showOfflineIndicator()
        console.log('⚠️ Application is offline')
    }
)

// Show offline indicator if already offline
if (!navigator.onLine) {
    showOfflineIndicator()
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>,
)
