import axios from 'axios'
import { API_CONFIG } from '../config/api'

// Create axios instance
const apiClient = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
        'Content-Type': 'application/json'
    }
})

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
    (response) => {
        return response.data
    },
    async (error) => {
        const originalRequest = error.config

        // Handle 401 - Unauthorized (token expired)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            try {
                const refreshToken = localStorage.getItem('refreshToken')
                const response = await axios.post(
                    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.REFRESH_TOKEN}`,
                    { refreshToken }
                )

                const { token } = response.data
                localStorage.setItem('authToken', token)

                originalRequest.headers.Authorization = `Bearer ${token}`
                return apiClient(originalRequest)
            } catch (refreshError) {
                // Refresh failed, logout user
                localStorage.removeItem('authToken')
                localStorage.removeItem('refreshToken')
                window.location.href = '/'
                return Promise.reject(refreshError)
            }
        }

        return Promise.reject(error)
    }
)

// API Service Methods
export const apiService = {
    // Authentication
    sendOTP: (phoneNumber, role, additionalId) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.SEND_OTP, {
            phoneNumber,
            role,
            additionalId
        })
    },

    verifyOTP: (phoneNumber, otp, role) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.VERIFY_OTP, {
            phoneNumber,
            otp,
            role
        })
    },

    logout: () => {
        return apiClient.post(API_CONFIG.ENDPOINTS.LOGOUT)
    },

    // Citizen Services
    getCitizenProfile: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.CITIZEN_PROFILE)
    },

    getPropertyTax: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.PROPERTY_TAX)
    },

    getCertificates: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.CERTIFICATES)
    },

    getLicenses: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.LICENSES)
    },

    getGrievances: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.GRIEVANCES)
    },

    createGrievance: (data) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.GRIEVANCES, data)
    },

    getTransactions: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.TRANSACTIONS)
    },

    // Contractor Services
    getContractorProfile: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.CONTRACTOR_PROFILE)
    },

    getParkingLots: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.PARKING_LOTS)
    },

    recordVehicleEntry: (lotId, vehicleData) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.VEHICLE_ENTRY, {
            lotId,
            ...vehicleData
        })
    },

    recordVehicleExit: (lotId, vehicleData) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.VEHICLE_EXIT, {
            lotId,
            ...vehicleData
        })
    },

    startShift: (lotId) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.SHIFT_START, { lotId })
    },

    endShift: (lotId) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.SHIFT_END, { lotId })
    },

    getTenders: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.TENDERS)
    },

    submitBill: (billData) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.BILLS, billData)
    },

    // Admin Services
    getAdminDashboard: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.ADMIN_DASHBOARD)
    },

    getParkingStatus: (zone = 'all') => {
        return apiClient.get(`${API_CONFIG.ENDPOINTS.PARKING_STATUS}?zone=${zone}`)
    },

    getViolations: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.VIOLATIONS)
    },

    getApplications: (status = 'pending') => {
        return apiClient.get(`${API_CONFIG.ENDPOINTS.APPLICATIONS}?status=${status}`)
    },

    getRevenue: (period = 'today') => {
        return apiClient.get(`${API_CONFIG.ENDPOINTS.REVENUE}?period=${period}`)
    },

    generateNotice: (violationId) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.GENERATE_NOTICE, { violationId })
    },

    // Payment Services
    createPaymentOrder: (amount, description, metadata) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.CREATE_ORDER, {
            amount,
            description,
            metadata
        })
    },

    verifyPayment: (paymentId, orderId, signature) => {
        return apiClient.post(API_CONFIG.ENDPOINTS.VERIFY_PAYMENT, {
            paymentId,
            orderId,
            signature
        })
    },

    getPaymentHistory: () => {
        return apiClient.get(API_CONFIG.ENDPOINTS.PAYMENT_HISTORY)
    },

    // Maps Services
    getParkingLocations: (zone = 'all') => {
        return apiClient.get(`${API_CONFIG.ENDPOINTS.PARKING_LOCATIONS}?zone=${zone}`)
    },

    searchLocation: (query) => {
        return apiClient.get(`${API_CONFIG.ENDPOINTS.SEARCH_LOCATION}?q=${query}`)
    }
}

// Offline queue for failed requests
let offlineQueue = []

export const queueOfflineRequest = (request) => {
    offlineQueue.push(request)
    localStorage.setItem('offlineQueue', JSON.stringify(offlineQueue))
}

export const processOfflineQueue = async () => {
    const queue = JSON.parse(localStorage.getItem('offlineQueue') || '[]')

    for (const request of queue) {
        try {
            await apiClient(request)
        } catch (error) {
            console.error('Failed to process offline request:', error)
        }
    }

    localStorage.removeItem('offlineQueue')
    offlineQueue = []
}

// Check online status and process queue
window.addEventListener('online', () => {
    console.log('Back online! Processing queued requests...')
    processOfflineQueue()
})

export default apiClient
