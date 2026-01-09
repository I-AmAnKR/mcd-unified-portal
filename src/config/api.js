// API Configuration
export const API_CONFIG = {
    // Base URL - Change this to your actual backend URL
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',

    // Timeout
    TIMEOUT: 30000,

    // API Endpoints
    ENDPOINTS: {
        // Authentication
        SEND_OTP: '/auth/send-otp',
        VERIFY_OTP: '/auth/verify-otp',
        LOGOUT: '/auth/logout',
        REFRESH_TOKEN: '/auth/refresh',

        // Citizen
        CITIZEN_PROFILE: '/citizen/profile',
        PROPERTY_TAX: '/citizen/property-tax',
        CERTIFICATES: '/citizen/certificates',
        LICENSES: '/citizen/licenses',
        GRIEVANCES: '/citizen/grievances',
        TRANSACTIONS: '/citizen/transactions',

        // Contractor
        CONTRACTOR_PROFILE: '/contractor/profile',
        PARKING_LOTS: '/contractor/parking-lots',
        VEHICLE_ENTRY: '/contractor/vehicle-entry',
        VEHICLE_EXIT: '/contractor/vehicle-exit',
        SHIFT_START: '/contractor/shift/start',
        SHIFT_END: '/contractor/shift/end',
        TENDERS: '/contractor/tenders',
        BILLS: '/contractor/bills',

        // Admin
        ADMIN_DASHBOARD: '/admin/dashboard',
        PARKING_STATUS: '/admin/parking-status',
        VIOLATIONS: '/admin/violations',
        APPLICATIONS: '/admin/applications',
        REVENUE: '/admin/revenue',
        GENERATE_NOTICE: '/admin/generate-notice',

        // Payments
        CREATE_ORDER: '/payment/create-order',
        VERIFY_PAYMENT: '/payment/verify',
        PAYMENT_HISTORY: '/payment/history',

        // Maps
        PARKING_LOCATIONS: '/maps/parking-locations',
        SEARCH_LOCATION: '/maps/search',
    }
}

// Google Maps Configuration
export const MAPS_CONFIG = {
    API_KEY: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_GOOGLE_MAPS_API_KEY',
    DEFAULT_CENTER: {
        lat: 28.6139, // Delhi coordinates
        lng: 77.2090
    },
    DEFAULT_ZOOM: 12,
    STYLES: [
        {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
        }
    ]
}

// Razorpay Configuration
export const PAYMENT_CONFIG = {
    RAZORPAY_KEY: import.meta.env.VITE_RAZORPAY_KEY || 'YOUR_RAZORPAY_KEY',
    CURRENCY: 'INR',
    COMPANY_NAME: 'Municipal Corporation of Delhi',
    COMPANY_LOGO: '/mcd-logo.png'
}

// PWA Configuration
export const PWA_CONFIG = {
    APP_NAME: 'MCD Unified Portal',
    SHORT_NAME: 'MCD Portal',
    DESCRIPTION: 'Municipal Corporation of Delhi - Digital Services',
    THEME_COLOR: '#0066ff',
    BACKGROUND_COLOR: '#ffffff',
    DISPLAY: 'standalone',
    ORIENTATION: 'portrait'
}
