# 🚀 Advanced Features Integration Guide

## Overview

This guide explains how to integrate and use the newly added advanced features:
1. ✅ Backend API Integration
2. ✅ PWA with Offline Support
3. ✅ Google Maps Integration
4. ✅ Interactive Parking Lot Map
5. ✅ Razorpay Payment Gateway

---

## 📦 Installed Packages

```bash
npm install axios @googlemaps/js-api-loader workbox-window
```

### Dependencies:
- **axios** - HTTP client for API calls
- **@googlemaps/js-api-loader** - Google Maps JavaScript API loader
- **workbox-window** - Service Worker utilities

---

## 1. 🔌 Backend API Integration

### Setup

1. **Configure API URL**:
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local`**:
   ```env
   VITE_API_URL=http://your-backend-url.com/api
   ```

### Usage

```javascript
import { apiService } from './services/api'

// Send OTP
const response = await apiService.sendOTP('9876543210', 'citizen', 'DL-123456')

// Verify OTP
const authResponse = await apiService.verifyOTP('9876543210', '123456', 'citizen')

// Get citizen profile
const profile = await apiService.getCitizenProfile()

// Record vehicle entry (contractor)
await apiService.recordVehicleEntry('PL-001', {
  vehicleNumber: 'DL-3C-AB-1234',
  timestamp: new Date().toISOString()
})

// Get parking status (admin)
const parkingStatus = await apiService.getParkingStatus('Central')
```

### Features:
- ✅ Automatic token management
- ✅ Request/Response interceptors
- ✅ Auto token refresh on 401
- ✅ Offline request queueing
- ✅ Error handling

### Offline Queue

Requests made while offline are automatically queued and synced when back online:

```javascript
import { queueOfflineRequest, processOfflineQueue } from './services/api'

// Manually queue a request
queueOfflineRequest({
  method: 'POST',
  url: '/api/contractor/vehicle-entry',
  data: { ... }
})

// Process queue when online
window.addEventListener('online', () => {
  processOfflineQueue()
})
```

---

## 2. 📱 PWA with Offline Support

### Features Implemented:
- ✅ Service Worker registration
- ✅ Offline caching
- ✅ Background sync
- ✅ Push notifications
- ✅ Install prompt
- ✅ Update notifications

### Usage

The PWA is automatically registered in `main.jsx`. To use PWA features:

```javascript
import pwa from './utils/pwa'

// Check if app is installed
if (pwa.isAppInstalled()) {
  console.log('Running as installed PWA')
}

// Prompt user to install
pwa.promptInstall()

// Request notification permission
const permission = await pwa.requestNotificationPermission()

// Subscribe to push notifications
const subscription = await pwa.subscribeToPush()

// Check online status
if (pwa.checkOnlineStatus()) {
  // Online
} else {
  // Offline
}
```

### Caching Strategy:
- **Static assets**: Cache-first
- **API requests**: Network-first with cache fallback
- **Runtime caching**: For dynamic content

### Install PWA:
1. Visit the app in Chrome/Edge
2. Look for install icon in address bar
3. Click "Install" or use custom install button

---

## 3. 🗺️ Google Maps Integration

### Setup

1. **Get API Key**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Maps JavaScript API
   - Create API key
   - Add to `.env.local`:
     ```env
     VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
     ```

2. **Enable Required APIs**:
   - Maps JavaScript API
   - Places API
   - Directions API
   - Geocoding API

### Usage

```javascript
import mapsService from './services/maps'

// Initialize Google Maps
await mapsService.initGoogleMaps()

// Create map
const map = await mapsService.createMap('map-container', {
  center: { lat: 28.6139, lng: 77.2090 },
  zoom: 12
})

// Add marker
const marker = mapsService.addMarker(map, 
  { lat: 28.6139, lng: 77.2090 },
  {
    title: 'Connaught Place Parking',
    infoContent: '<h3>Parking Lot</h3><p>50/100 occupied</p>'
  }
)

// Get current location
const userLocation = await mapsService.getCurrentLocation()

// Find nearest parking
const nearest = await mapsService.findNearestParking(parkingLots)

// Get directions
const directions = await mapsService.getDirections(
  userLocation,
  { lat: 28.6139, lng: 77.2090 }
)

// Display directions on map
await mapsService.displayDirections(map, origin, destination)
```

---

## 4. 🅿️ Interactive Parking Lot Map

### Implementation Example

```javascript
import { useEffect, useState } from 'react'
import mapsService from '../services/maps'
import { apiService } from '../services/api'

function ParkingMap() {
  const [map, setMap] = useState(null)
  const [markers, setMarkers] = useState([])

  useEffect(() => {
    initMap()
  }, [])

  const initMap = async () => {
    // Create map
    const mapInstance = await mapsService.createMap('parking-map')
    setMap(mapInstance)

    // Fetch parking lots from API
    const parkingLots = await apiService.getParkingLocations()

    // Add markers
    const parkingMarkers = mapsService.addParkingMarkers(mapInstance, parkingLots)
    setMarkers(parkingMarkers)
  }

  return (
    <div>
      <div id="parking-map" style={{ width: '100%', height: '500px' }}></div>
      
      <button onClick={async () => {
        const nearest = await mapsService.findNearestParking(parkingLots)
        alert(`Nearest: ${nearest.name} - ${nearest.distance}km away`)
      }}>
        Find Nearest Parking
      </button>
    </div>
  )
}
```

### Parking Lot Data Structure:

```javascript
const parkingLot = {
  id: 'PL-001',
  name: 'Connaught Place',
  zone: 'Central',
  position: { lat: 28.6139, lng: 77.2090 },
  current: 85,
  max: 100,
  status: 'warning', // 'ok', 'warning', 'violation', 'offline'
  contractor: 'Amit Sharma',
  revenue: 12500
}
```

### Marker Colors:
- 🟢 Green: OK (< 80% capacity)
- 🟡 Orange: Warning (80-99% capacity)
- 🔴 Red: Violation (≥ 100% capacity)
- ⚫ Gray: Offline

---

## 5. 💳 Razorpay Payment Gateway

### Setup

1. **Get Razorpay Keys**:
   - Sign up at [Razorpay](https://razorpay.com/)
   - Get API keys from Dashboard
   - Add to `.env.local`:
     ```env
     VITE_RAZORPAY_KEY=rzp_test_your_key_here
     ```

2. **Backend Integration**:
   Your backend must implement:
   - `/api/payment/create-order` - Create Razorpay order
   - `/api/payment/verify` - Verify payment signature

### Usage

```javascript
import paymentService from './services/payment'

// Pay property tax
await paymentService.payPropertyTax(
  {
    amount: 5000,
    propertyId: 'DL-123456',
    ownerName: 'Rajesh Kumar',
    phone: '9876543210',
    email: 'rajesh@example.com',
    assessmentYear: '2025-26'
  },
  {
    onSuccess: (response) => {
      console.log('Payment successful!', response)
      alert(`Payment ID: ${response.paymentId}`)
    },
    onError: (error) => {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    },
    onDismiss: () => {
      console.log('Payment cancelled by user')
    }
  }
)

// Pay parking fee
await paymentService.payParkingFee(
  {
    amount: 60,
    lotId: 'PL-001',
    lotName: 'Connaught Place',
    vehicleNumber: 'DL-3C-AB-1234',
    duration: '3 hours',
    customerName: 'John Doe',
    phone: '9876543210'
  },
  {
    onSuccess: (response) => {
      // Update UI, show receipt
    }
  }
)

// Download receipt
await paymentService.downloadReceipt('pay_abc123')

// Get payment history
const history = await paymentService.getPaymentHistory()
```

### Payment Types Supported:
1. Property Tax
2. Certificate Fees
3. License Fees
4. Parking Fees
5. Fines/Penalties

### Test Cards (Razorpay Test Mode):
- **Success**: 4111 1111 1111 1111
- **Failure**: 4111 1111 1111 1112
- CVV: Any 3 digits
- Expiry: Any future date

---

## 🔧 Integration Checklist

### Backend API
- [ ] Set `VITE_API_URL` in `.env.local`
- [ ] Implement backend endpoints
- [ ] Test authentication flow
- [ ] Test offline queue sync

### Google Maps
- [ ] Get Google Maps API key
- [ ] Enable required APIs
- [ ] Set `VITE_GOOGLE_MAPS_API_KEY`
- [ ] Test map rendering
- [ ] Test marker placement
- [ ] Test directions

### Razorpay
- [ ] Create Razorpay account
- [ ] Get API keys
- [ ] Set `VITE_RAZORPAY_KEY`
- [ ] Implement backend order creation
- [ ] Implement backend payment verification
- [ ] Test payment flow
- [ ] Test receipt generation

### PWA
- [ ] Test service worker registration
- [ ] Test offline functionality
- [ ] Test install prompt
- [ ] Generate app icons (72x72 to 512x512)
- [ ] Test push notifications
- [ ] Test background sync

---

## 📝 Example: Complete Integration

Here's how to integrate all features in a component:

```javascript
import { useState, useEffect } from 'react'
import { apiService } from '../services/api'
import mapsService from '../services/maps'
import paymentService from '../services/payment'
import pwa from '../utils/pwa'

function IntegratedComponent() {
  const [parkingLots, setParkingLots] = useState([])
  const [map, setMap] = useState(null)
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    loadData()
    initMap()
    setupPWA()
  }, [])

  const loadData = async () => {
    try {
      const lots = await apiService.getParkingLocations()
      setParkingLots(lots)
    } catch (error) {
      console.error('Failed to load parking lots:', error)
    }
  }

  const initMap = async () => {
    const mapInstance = await mapsService.createMap('map')
    setMap(mapInstance)
  }

  const setupPWA = () => {
    pwa.setupOnlineListeners(
      () => setIsOnline(true),
      () => setIsOnline(false)
    )
  }

  const handlePayment = async () => {
    await paymentService.payPropertyTax(
      {
        amount: 5000,
        propertyId: 'DL-123456',
        ownerName: 'User Name',
        phone: '9876543210'
      },
      {
        onSuccess: () => alert('Payment successful!'),
        onError: () => alert('Payment failed!')
      }
    )
  }

  return (
    <div>
      <div>Status: {isOnline ? '🟢 Online' : '🔴 Offline'}</div>
      <div id="map" style={{ height: '400px' }}></div>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  )
}
```

---

## 🚀 Deployment Notes

### Environment Variables
Make sure to set production values:
```env
VITE_API_URL=https://api.mcdportal.gov.in/api
VITE_GOOGLE_MAPS_API_KEY=production_key
VITE_RAZORPAY_KEY=rzp_live_production_key
```

### HTTPS Required
- PWA features require HTTPS
- Payment gateway requires HTTPS
- Geolocation requires HTTPS

### Build for Production
```bash
npm run build
```

### Test PWA
```bash
npm run preview
```

---

## 📚 Additional Resources

- [Axios Documentation](https://axios-http.com/)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [Razorpay Documentation](https://razorpay.com/docs/)
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

---

## 🆘 Troubleshooting

### Maps not loading?
- Check API key in `.env.local`
- Verify APIs are enabled in Google Cloud Console
- Check browser console for errors

### Payments failing?
- Verify Razorpay key is correct
- Check backend is creating orders properly
- Test with Razorpay test cards first

### PWA not installing?
- Must be served over HTTPS (or localhost)
- Check manifest.json is accessible
- Verify service worker is registered

### Offline mode not working?
- Check service worker is active
- Verify caching strategy in sw.js
- Check browser console for SW errors

---

**All features are now integrated and ready to use!** 🎉
