# MCD Unified Portal - System Architecture

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     MCD UNIFIED PORTAL                          │
│                   (React 19.2 + Vite 7.3)                       │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────────┐
        │      Landing Page (Tri-Gate)            │
        │  🏛️ Main Entry Point with Search        │
        └─────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   CITIZEN    │    │  CONTRACTOR  │    │    ADMIN     │
│   PORTAL     │    │   PORTAL     │    │   PORTAL     │
│     👤       │    │     🏗️       │    │     🏛️       │
└──────────────┘    └──────────────┘    └──────────────┘
        │                   │                     │
        ▼                   ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ OTP Login    │    │ OTP Login    │    │ OTP Login    │
│ +Property ID │    │ +License ID  │    │ +Employee ID │
└──────────────┘    └──────────────┘    └──────────────┘
        │                   │                     │
        ▼                   ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Dashboard   │    │  Dashboard   │    │ Command Ctr  │
│              │    │              │    │              │
│ • Tax        │    │ • Shift Mgmt │    │ • Live Map   │
│ • Certs      │    │ • Parking    │    │ • Violations │
│ • Licenses   │    │ • Tenders    │    │ • Analytics  │
│ • Grievances │    │ • Billing    │    │ • Apps Queue │
└──────────────┘    └──────────────┘    └──────────────┘
```

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Current)                        │
│  React Components → State Management → Local Storage        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Planned)                          │
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│  │   Node.js    │    │   Express    │    │     JWT      │ │
│  │   Server     │───▶│   REST API   │───▶│     Auth     │ │
│  └──────────────┘    └──────────────┘    └──────────────┘ │
│                              │                              │
└──────────────────────────────┼──────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE LAYER                             │
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│  │  PostgreSQL  │    │   Firebase   │    │    Redis     │ │
│  │  (Supabase)  │    │  Realtime DB │    │    Cache     │ │
│  │              │    │              │    │              │ │
│  │ • Users      │    │ • Live Count │    │ • Sessions   │ │
│  │ • Payments   │    │ • Violations │    │ • OTP Codes  │ │
│  │ • Apps       │    │ • Alerts     │    │              │ │
│  └──────────────┘    └──────────────┘    └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  EXTERNAL SERVICES                           │
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│  │   Payment    │    │     Maps     │    │     SMS      │ │
│  │   Gateway    │    │  MapMyIndia  │    │    Twilio    │ │
│  │  Razorpay    │    │ Google Maps  │    │  WhatsApp    │ │
│  └──────────────┘    └──────────────┘    └──────────────┘ │
│                                                              │
│  ┌──────────────┐    ┌──────────────┐                      │
│  │   AI/ML      │    │   Storage    │                      │
│  │   YOLOv8     │    │     S3       │                      │
│  │   TensorFlow │    │  Cloudinary  │                      │
│  └──────────────┘    └──────────────┘                      │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Component Hierarchy

```
App.jsx
│
├── LandingPage.jsx
│   ├── Navbar
│   ├── Hero Section
│   │   ├── Search Bar
│   │   └── Quick Actions
│   ├── Role Cards (Tri-Gate)
│   │   ├── Citizen Card
│   │   ├── Contractor Card
│   │   └── Admin Card
│   ├── Features Section
│   ├── Stats Section
│   └── Footer
│
├── Login.jsx
│   ├── Role Header
│   ├── Phone Input Step
│   ├── OTP Input Step
│   └── Security Notice
│
├── CitizenDashboard.jsx
│   ├── Navbar
│   ├── Welcome Banner
│   ├── Stats Grid
│   ├── Service Cards
│   ├── Transactions Table
│   ├── Grievances List
│   └── Bottom Nav (Mobile)
│
├── ContractorDashboard.jsx
│   ├── Navbar
│   ├── Shift Control
│   ├── Live Capacity Dashboard
│   │   ├── Status Display
│   │   ├── Progress Bar
│   │   ├── Entry/Exit Buttons
│   │   └── Mode Toggle
│   ├── Stats Grid
│   ├── Activity Log
│   ├── Tenders List
│   └── Bottom Nav (Mobile)
│
└── AdminDashboard.jsx
    ├── Navbar
    ├── Alert Banner
    ├── Stats Ticker
    ├── Interactive Map
    │   ├── Zone Filter
    │   └── Status Pins
    ├── Parking Lot Status
    ├── Violations Panel
    ├── Applications Queue
    ├── Revenue Analytics
    └── Bottom Nav (Mobile)
```

## 🔐 Authentication Flow

```
User Visits Portal
        │
        ▼
Selects Role (Citizen/Contractor/Admin)
        │
        ▼
Enters Mobile Number + Role-Specific ID
        │
        ▼
Backend Generates 6-Digit OTP
        │
        ▼
OTP Sent via SMS (Twilio)
        │
        ▼
User Enters OTP
        │
        ▼
Backend Validates OTP
        │
        ├─── Valid ───▶ Generate JWT Token
        │                      │
        │                      ▼
        │              Store in localStorage
        │                      │
        │                      ▼
        │              Redirect to Dashboard
        │
        └─── Invalid ──▶ Show Error + Retry
```

## 🚗 Parking Management Flow (Contractor)

```
Contractor Logs In
        │
        ▼
Clicks "Start Shift"
        │
        ▼
┌─────────────────────────────────────┐
│    Vehicle Arrives at Gate          │
└─────────────────────────────────────┘
        │
        ├─── Auto Mode ───▶ Camera Detects Vehicle
        │                          │
        │                          ▼
        │                  ANPR Reads License Plate
        │                          │
        │                          ▼
        │                  Auto-Increment Count
        │
        └─── Manual Mode ──▶ Attendant Clicks (+)
                                    │
                                    ▼
                            Count Incremented
                                    │
                                    ▼
                    ┌───────────────────────────┐
                    │  Check: Count > Max?      │
                    └───────────────────────────┘
                            │           │
                    YES ◀───┘           └───▶ NO
                     │                          │
                     ▼                          ▼
            Alert Admin              Update Firebase
            (Violation)                       │
                     │                        ▼
                     │                Update Local DB
                     │                        │
                     │                        ▼
                     │                Add to Revenue
                     │                        │
                     └────────────────────────┘
                                    │
                                    ▼
                        Sync to PostgreSQL (Backup)
```

## 🚨 Violation Detection Flow (Admin)

```
Real-Time Monitoring
        │
        ▼
┌─────────────────────────────────────┐
│  Firebase Listener (Live Updates)   │
└─────────────────────────────────────┘
        │
        ▼
Check Conditions:
├─ Current > Max Capacity?
├─ Offline for > 2 hours?
└─ Data mismatch detected?
        │
        ▼ (Any TRUE)
┌─────────────────────────────────────┐
│      VIOLATION DETECTED             │
└─────────────────────────────────────┘
        │
        ├─── Log to Database
        │
        ├─── Update Map Pin (Red)
        │
        ├─── Send Alert to Admin Dashboard
        │
        ├─── Send WhatsApp to Contractor
        │
        └─── Generate Show Cause Notice PDF
                        │
                        ▼
                Admin Reviews Evidence
                        │
                        ▼
                Takes Action:
                ├─ Issue Fine
                ├─ Suspend License
                └─ Close as Resolved
```

## 📊 Revenue Analytics Pipeline

```
Vehicle Entry/Exit Events
        │
        ▼
Calculate Duration & Fee
        │
        ▼
Store Transaction
        │
        ├─── Real-time ───▶ Firebase (Live Dashboard)
        │
        └─── Batch ────────▶ PostgreSQL (Reports)
                                    │
                                    ▼
                        Aggregation Queries:
                        ├─ Daily Revenue
                        ├─ Weekly Revenue
                        ├─ Monthly Revenue
                        └─ Zone-wise Revenue
                                    │
                                    ▼
                        ML Model (Prediction)
                                    │
                                    ▼
                        Forecast Next Month
                                    │
                                    ▼
                        Display on Admin Dashboard
```

## 🎨 Theming System

```
User Toggles Theme
        │
        ▼
Update State (theme = 'dark' | 'light')
        │
        ▼
Set document.documentElement.setAttribute('data-theme', theme)
        │
        ▼
CSS Variables Update:
├─ --color-bg-primary
├─ --color-text-primary
├─ --color-surface
└─ ... (all theme-dependent vars)
        │
        ▼
Save to localStorage
        │
        ▼
UI Re-renders with New Colors
```

## 📱 Responsive Breakpoints

```
┌─────────────────────────────────────────────────────────┐
│  Mobile (< 768px)                                       │
│  ├─ Single column layout                               │
│  ├─ Bottom navigation                                  │
│  ├─ Stacked cards                                      │
│  └─ Touch-optimized buttons                            │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│  Tablet (769px - 1024px)                                │
│  ├─ 2-column grid                                       │
│  ├─ Hybrid navigation                                   │
│  ├─ Medium spacing                                      │
│  └─ Adaptive components                                 │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│  Desktop (> 1024px)                                     │
│  ├─ Multi-column grid (3-4 cols)                       │
│  ├─ Top navigation                                      │
│  ├─ Sidebar (optional)                                  │
│  └─ Large interactive elements                          │
└─────────────────────────────────────────────────────────┘
```

## 🔄 State Management (Current)

```
Component Level:
├─ useState for local state
├─ useEffect for side effects
└─ useNavigate for routing

Global Level (Planned):
├─ Context API for theme
├─ Redux for complex state
└─ React Query for server state
```

## 🚀 Deployment Architecture (Planned)

```
┌─────────────────────────────────────────────────────────┐
│                    PRODUCTION                            │
└─────────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌──────────┐    ┌──────────┐    ┌──────────┐
│  Vercel  │    │   AWS    │    │  Azure   │
│  (CDN)   │    │   EC2    │    │   VM     │
│          │    │          │    │          │
│ Frontend │    │ Backend  │    │ Database │
└──────────┘    └──────────┘    └──────────┘
        │               │               │
        └───────────────┼───────────────┘
                        │
                        ▼
                ┌──────────────┐
                │  CloudFlare  │
                │     CDN      │
                └──────────────┘
                        │
                        ▼
                   End Users
```

---

This architecture is designed for:
✅ **Scalability** - Handle millions of users
✅ **Performance** - Fast loading and real-time updates
✅ **Security** - Multi-layer authentication and encryption
✅ **Reliability** - 99.9% uptime with redundancy
✅ **Maintainability** - Clean code and modular design
