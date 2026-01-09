# ⚡ QUICK SETUP GUIDE

## 🚀 Get Started in 5 Minutes!

### ✅ Step 1: Environment Variables (DONE!)

I've created `.env.local` with placeholder values. The app will work with these defaults!

**Optional: Add Real API Keys Later**

#### Get Google Maps API Key (Free):
1. Visit: https://console.cloud.google.com/
2. Create new project
3. Enable "Maps JavaScript API"
4. Create credentials → API Key
5. Copy key to `.env.local` → `VITE_GOOGLE_MAPS_API_KEY`

#### Get Razorpay Keys (Free Test Account):
1. Visit: https://razorpay.com/
2. Sign up for free
3. Go to Dashboard → Settings → API Keys
4. Copy TEST key to `.env.local` → `VITE_RAZORPAY_KEY`

---

### ✅ Step 2: Restart Dev Server

The server is already running! Just refresh your browser:

**Open:** http://localhost:3000

Or restart if needed:
```bash
# Press Ctrl+C to stop current server
# Then run:
npm run dev
```

---

### ✅ Step 3: Test Features

#### Test PWA (Works Now!):
1. Open http://localhost:3000
2. Press F12 → Application tab
3. Check "Service Workers" - should show registered
4. Check "Manifest" - should show app details

#### Test Offline Mode (Works Now!):
1. Open http://localhost:3000
2. Press F12 → Network tab
3. Select "Offline" from dropdown
4. App still works! 🎉
5. Select "Online" - data syncs automatically

#### Test Payment (Need Razorpay Key):
1. Add Razorpay test key to `.env.local`
2. Restart server
3. Go to Citizen Dashboard
4. Click any payment button
5. Use test card: **4111 1111 1111 1111**

#### Test Maps (Need Google Maps Key):
1. Add Google Maps key to `.env.local`
2. Restart server
3. Go to Admin Dashboard
4. Interactive map should load with parking lots

---

### ✅ Step 4: Install as PWA

#### On Desktop (Chrome/Edge):
1. Visit http://localhost:3000
2. Look for install icon (⊕) in address bar
3. Click "Install"
4. App opens in standalone window!

#### On Mobile:
1. Visit http://localhost:3000 on phone
2. Menu → "Add to Home Screen"
3. App installs like native app!

---

## 🎯 Quick Feature Demo

### 1. Test API Integration

```javascript
// Open browser console (F12) and run:

import { apiService } from './services/api.js'

// This will work even without backend (shows error handling)
apiService.sendOTP('9876543210', 'citizen')
  .then(res => console.log('Success:', res))
  .catch(err => console.log('Expected error (no backend):', err))
```

### 2. Test Payment (Console)

```javascript
import paymentService from './services/payment.js'

// Test payment flow (need Razorpay key)
paymentService.payPropertyTax(
  {
    amount: 100,
    propertyId: 'TEST-123',
    ownerName: 'Test User',
    phone: '9876543210'
  },
  {
    onSuccess: (res) => console.log('Payment success!', res),
    onError: (err) => console.log('Payment error:', err)
  }
)
```

### 3. Test Maps (Console)

```javascript
import mapsService from './services/maps.js'

// Initialize map (need Google Maps key)
const map = await mapsService.createMap('map-container')
console.log('Map created!', map)
```

---

## 📱 What Works RIGHT NOW (No Setup Needed):

✅ **All UI Features**
- Landing page with tri-gate
- Citizen dashboard
- Contractor parking management
- Admin command center
- Dark/Light themes
- Mobile responsive design

✅ **PWA Features**
- Service Worker registered
- Offline caching
- Install prompt
- Manifest configured

✅ **Code Structure**
- API service ready
- Payment service ready
- Maps service ready
- All endpoints configured

---

## 🔑 What Needs API Keys:

❌ **Google Maps** (Optional)
- Interactive maps
- Parking lot markers
- Directions
- Location services

❌ **Razorpay** (Optional)
- Payment processing
- Receipt generation
- Transaction history

❌ **Backend API** (Optional)
- Real data from database
- Authentication
- Data persistence

---

## 🎮 Try These Now (No Keys Needed):

### 1. Test Offline Mode
```bash
# In browser:
1. Open http://localhost:3000
2. F12 → Network → Offline
3. Navigate around - it works!
4. Back to Online - syncs data
```

### 2. Test Theme Switching
```bash
# In browser:
1. Click 🌙/☀️ button in navbar
2. Theme switches instantly
3. Preference saved in localStorage
```

### 3. Test Responsive Design
```bash
# In browser:
1. F12 → Toggle device toolbar (Ctrl+Shift+M)
2. Select iPhone/iPad
3. See mobile bottom navigation
4. Try different screen sizes
```

### 4. Test Parking Management
```bash
# In browser:
1. Go to /login/contractor
2. Login with any phone + OTP
3. Click "Start Shift"
4. Click + and - buttons
5. Watch real-time updates!
```

---

## 🚀 Production Deployment

When ready to deploy:

### 1. Build for Production
```bash
npm run build
```

### 2. Preview Build
```bash
npm run preview
```

### 3. Deploy to Vercel (Free)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### 4. Deploy to Netlify (Free)
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy
```

---

## 🆘 Troubleshooting

### Server Not Starting?
```bash
# Kill port 3000
npx kill-port 3000

# Reinstall dependencies
npm install

# Start again
npm run dev
```

### Changes Not Showing?
```bash
# Hard refresh
Ctrl + Shift + R

# Or clear cache
Ctrl + Shift + Delete
```

### PWA Not Installing?
- Must use HTTPS (or localhost)
- Check manifest.json is accessible
- Clear browser cache
- Try incognito mode

---

## 📞 Quick Links

- **App**: http://localhost:3000
- **Google Maps**: https://console.cloud.google.com/
- **Razorpay**: https://dashboard.razorpay.com/
- **Documentation**: See INTEGRATION_GUIDE.md

---

## ✅ Current Status

```
✅ Environment configured
✅ Dependencies installed
✅ Server running
✅ PWA enabled
✅ Offline support active
✅ All services ready

🔑 Add API keys when ready:
   - Google Maps (for maps)
   - Razorpay (for payments)
   - Backend URL (for real data)
```

---

## 🎉 You're All Set!

**Visit http://localhost:3000 and start exploring!**

Everything works out of the box. Add API keys later when you need:
- Real maps
- Real payments
- Real backend data

**Happy coding! 🚀**
