// PWA Service Worker Registration and Management

let registration = null

// Register service worker
export const registerServiceWorker = async () => {
    if (!('serviceWorker' in navigator)) {
        console.warn('Service Worker not supported in this browser')
        return null
    }

    try {
        registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/'
        })

        console.log('✅ Service Worker registered successfully:', registration.scope)

        // Check for updates
        registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing
            console.log('🔄 Service Worker update found')

            newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // New service worker available
                    showUpdateNotification()
                }
            })
        })

        return registration
    } catch (error) {
        console.error('❌ Service Worker registration failed:', error)
        return null
    }
}

// Unregister service worker
export const unregisterServiceWorker = async () => {
    if (!registration) {
        return false
    }

    try {
        const success = await registration.unregister()
        console.log('Service Worker unregistered:', success)
        return success
    } catch (error) {
        console.error('Failed to unregister Service Worker:', error)
        return false
    }
}

// Update service worker
export const updateServiceWorker = () => {
    if (!registration) {
        return
    }

    registration.update()
}

// Skip waiting and activate new service worker
export const skipWaiting = () => {
    if (!registration || !registration.waiting) {
        return
    }

    registration.waiting.postMessage({ type: 'SKIP_WAITING' })
}

// Show update notification
const showUpdateNotification = () => {
    const updateBanner = document.createElement('div')
    updateBanner.id = 'sw-update-banner'
    updateBanner.innerHTML = `
    <div style="
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #0066ff, #0052cc);
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      z-index: 10000;
      display: flex;
      align-items: center;
      gap: 16px;
      max-width: 90%;
      animation: slideUp 0.3s ease-out;
    ">
      <div>
        <strong>New version available!</strong>
        <p style="margin: 4px 0 0 0; font-size: 14px; opacity: 0.9;">
          Click to update and get the latest features.
        </p>
      </div>
      <button id="sw-update-btn" style="
        background: white;
        color: #0066ff;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
      ">
        Update Now
      </button>
    </div>
  `

    document.body.appendChild(updateBanner)

    document.getElementById('sw-update-btn').addEventListener('click', () => {
        skipWaiting()
        window.location.reload()
    })
}

// Request notification permission
export const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
        console.warn('Notifications not supported')
        return 'denied'
    }

    if (Notification.permission === 'granted') {
        return 'granted'
    }

    if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission()
        return permission
    }

    return Notification.permission
}

// Subscribe to push notifications
export const subscribeToPush = async () => {
    if (!registration) {
        console.error('Service Worker not registered')
        return null
    }

    try {
        const permission = await requestNotificationPermission()

        if (permission !== 'granted') {
            console.warn('Notification permission not granted')
            return null
        }

        // Get push subscription
        let subscription = await registration.pushManager.getSubscription()

        if (!subscription) {
            // Create new subscription
            const vapidPublicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY || ''

            subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
            })

            console.log('✅ Push subscription created')
        }

        return subscription
    } catch (error) {
        console.error('❌ Failed to subscribe to push:', error)
        return null
    }
}

// Unsubscribe from push notifications
export const unsubscribeFromPush = async () => {
    if (!registration) {
        return false
    }

    try {
        const subscription = await registration.pushManager.getSubscription()

        if (subscription) {
            await subscription.unsubscribe()
            console.log('Unsubscribed from push notifications')
            return true
        }

        return false
    } catch (error) {
        console.error('Failed to unsubscribe from push:', error)
        return false
    }
}

// Check if app is installed (PWA)
export const isAppInstalled = () => {
    return window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true
}

// Prompt to install PWA
export const promptInstall = () => {
    return new Promise((resolve) => {
        let deferredPrompt = null

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault()
            deferredPrompt = e

            // Show custom install button
            const installButton = document.getElementById('pwa-install-btn')
            if (installButton) {
                installButton.style.display = 'block'

                installButton.addEventListener('click', async () => {
                    if (!deferredPrompt) {
                        return
                    }

                    deferredPrompt.prompt()
                    const { outcome } = await deferredPrompt.userChoice

                    console.log(`Install prompt outcome: ${outcome}`)
                    deferredPrompt = null
                    installButton.style.display = 'none'

                    resolve(outcome === 'accepted')
                })
            }
        })

        window.addEventListener('appinstalled', () => {
            console.log('✅ PWA installed successfully')
            deferredPrompt = null
            resolve(true)
        })
    })
}

// Utility: Convert VAPID key
function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4)
    const base64 = (base64String + padding)
        .replace(/\-/g, '+')
        .replace(/_/g, '/')

    const rawData = window.atob(base64)
    const outputArray = new Uint8Array(rawData.length)

    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i)
    }

    return outputArray
}

// Check online/offline status
export const checkOnlineStatus = () => {
    return navigator.onLine
}

// Listen to online/offline events
export const setupOnlineListeners = (onOnline, onOffline) => {
    window.addEventListener('online', () => {
        console.log('🌐 Back online')
        if (onOnline) onOnline()
    })

    window.addEventListener('offline', () => {
        console.log('📴 Gone offline')
        if (onOffline) onOffline()
    })
}

// Show offline indicator
export const showOfflineIndicator = () => {
    let indicator = document.getElementById('offline-indicator')

    if (!indicator) {
        indicator = document.createElement('div')
        indicator.id = 'offline-indicator'
        indicator.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: #ef4444;
        color: white;
        padding: 8px;
        text-align: center;
        font-weight: 600;
        z-index: 10001;
        animation: slideDown 0.3s ease-out;
      ">
        📴 You are offline. Some features may be limited.
      </div>
    `
        document.body.appendChild(indicator)
    }
}

// Hide offline indicator
export const hideOfflineIndicator = () => {
    const indicator = document.getElementById('offline-indicator')
    if (indicator) {
        indicator.remove()
    }
}

export default {
    registerServiceWorker,
    unregisterServiceWorker,
    updateServiceWorker,
    skipWaiting,
    requestNotificationPermission,
    subscribeToPush,
    unsubscribeFromPush,
    isAppInstalled,
    promptInstall,
    checkOnlineStatus,
    setupOnlineListeners,
    showOfflineIndicator,
    hideOfflineIndicator
}
