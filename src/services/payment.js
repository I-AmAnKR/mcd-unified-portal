import { PAYMENT_CONFIG } from '../config/api'
import { apiService } from './api'

// Load Razorpay script
export const loadRazorpay = () => {
    return new Promise((resolve, reject) => {
        // Check if already loaded
        if (window.Razorpay) {
            resolve(window.Razorpay)
            return
        }

        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        script.async = true

        script.onload = () => {
            resolve(window.Razorpay)
        }

        script.onerror = () => {
            reject(new Error('Failed to load Razorpay SDK'))
        }

        document.body.appendChild(script)
    })
}

// Initialize payment
export const initiatePayment = async (paymentData) => {
    try {
        // Load Razorpay SDK
        await loadRazorpay()

        // Create order on backend
        const orderResponse = await apiService.createPaymentOrder(
            paymentData.amount,
            paymentData.description,
            paymentData.metadata
        )

        const { orderId, amount, currency } = orderResponse

        // Razorpay options
        const options = {
            key: PAYMENT_CONFIG.RAZORPAY_KEY,
            amount: amount, // Amount in paise
            currency: currency || PAYMENT_CONFIG.CURRENCY,
            name: PAYMENT_CONFIG.COMPANY_NAME,
            description: paymentData.description,
            image: PAYMENT_CONFIG.COMPANY_LOGO,
            order_id: orderId,

            // Prefill customer details
            prefill: {
                name: paymentData.customerName || '',
                email: paymentData.customerEmail || '',
                contact: paymentData.customerPhone || ''
            },

            // Notes
            notes: paymentData.metadata || {},

            // Theme
            theme: {
                color: '#0066ff'
            },

            // Handler for successful payment
            handler: async function (response) {
                try {
                    // Verify payment on backend
                    const verificationResult = await apiService.verifyPayment(
                        response.razorpay_payment_id,
                        response.razorpay_order_id,
                        response.razorpay_signature
                    )

                    if (verificationResult.success) {
                        // Payment successful
                        if (paymentData.onSuccess) {
                            paymentData.onSuccess({
                                paymentId: response.razorpay_payment_id,
                                orderId: response.razorpay_order_id,
                                ...verificationResult
                            })
                        }
                    } else {
                        throw new Error('Payment verification failed')
                    }
                } catch (error) {
                    console.error('Payment verification error:', error)
                    if (paymentData.onError) {
                        paymentData.onError(error)
                    }
                }
            },

            // Handler for payment modal close
            modal: {
                ondismiss: function () {
                    if (paymentData.onDismiss) {
                        paymentData.onDismiss()
                    }
                }
            }
        }

        // Create Razorpay instance and open checkout
        const razorpay = new window.Razorpay(options)

        razorpay.on('payment.failed', function (response) {
            console.error('Payment failed:', response.error)
            if (paymentData.onError) {
                paymentData.onError({
                    code: response.error.code,
                    description: response.error.description,
                    source: response.error.source,
                    step: response.error.step,
                    reason: response.error.reason,
                    metadata: response.error.metadata
                })
            }
        })

        razorpay.open()

        return razorpay

    } catch (error) {
        console.error('Payment initiation error:', error)
        if (paymentData.onError) {
            paymentData.onError(error)
        }
        throw error
    }
}

// Payment service for different types
export const paymentService = {
    // Pay property tax
    payPropertyTax: async (taxData, callbacks) => {
        return initiatePayment({
            amount: taxData.amount * 100, // Convert to paise
            description: `Property Tax Payment - ${taxData.propertyId}`,
            customerName: taxData.ownerName,
            customerPhone: taxData.phone,
            customerEmail: taxData.email,
            metadata: {
                type: 'property_tax',
                propertyId: taxData.propertyId,
                assessmentYear: taxData.assessmentYear
            },
            ...callbacks
        })
    },

    // Pay for certificate
    payCertificateFee: async (certificateData, callbacks) => {
        return initiatePayment({
            amount: certificateData.amount * 100,
            description: `${certificateData.type} Certificate Fee`,
            customerName: certificateData.applicantName,
            customerPhone: certificateData.phone,
            customerEmail: certificateData.email,
            metadata: {
                type: 'certificate_fee',
                certificateType: certificateData.type,
                applicationId: certificateData.applicationId
            },
            ...callbacks
        })
    },

    // Pay license fee
    payLicenseFee: async (licenseData, callbacks) => {
        return initiatePayment({
            amount: licenseData.amount * 100,
            description: `${licenseData.type} License Fee`,
            customerName: licenseData.applicantName,
            customerPhone: licenseData.phone,
            customerEmail: licenseData.email,
            metadata: {
                type: 'license_fee',
                licenseType: licenseData.type,
                applicationId: licenseData.applicationId
            },
            ...callbacks
        })
    },

    // Pay parking fee
    payParkingFee: async (parkingData, callbacks) => {
        return initiatePayment({
            amount: parkingData.amount * 100,
            description: `Parking Fee - ${parkingData.lotName}`,
            customerName: parkingData.customerName,
            customerPhone: parkingData.phone,
            metadata: {
                type: 'parking_fee',
                lotId: parkingData.lotId,
                vehicleNumber: parkingData.vehicleNumber,
                duration: parkingData.duration
            },
            ...callbacks
        })
    },

    // Pay fine/penalty
    payFine: async (fineData, callbacks) => {
        return initiatePayment({
            amount: fineData.amount * 100,
            description: `Fine Payment - ${fineData.violationType}`,
            customerName: fineData.payerName,
            customerPhone: fineData.phone,
            metadata: {
                type: 'fine',
                violationId: fineData.violationId,
                violationType: fineData.violationType
            },
            ...callbacks
        })
    },

    // Get payment history
    getPaymentHistory: async () => {
        try {
            const history = await apiService.getPaymentHistory()
            return history
        } catch (error) {
            console.error('Error fetching payment history:', error)
            throw error
        }
    },

    // Download receipt
    downloadReceipt: async (paymentId) => {
        try {
            // This would typically call a backend endpoint to generate PDF
            const response = await fetch(`${apiService.defaults.baseURL}/payment/receipt/${paymentId}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                }
            })

            if (!response.ok) {
                throw new Error('Failed to download receipt')
            }

            const blob = await response.blob()
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `MCD_Receipt_${paymentId}.pdf`
            document.body.appendChild(a)
            a.click()
            window.URL.revokeObjectURL(url)
            document.body.removeChild(a)
        } catch (error) {
            console.error('Error downloading receipt:', error)
            throw error
        }
    }
}

// Utility function to format amount
export const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount)
}

// Utility function to validate payment amount
export const validatePaymentAmount = (amount) => {
    if (!amount || amount <= 0) {
        return { valid: false, error: 'Amount must be greater than zero' }
    }
    if (amount > 1000000) {
        return { valid: false, error: 'Amount exceeds maximum limit of ₹10,00,000' }
    }
    return { valid: true }
}

export default paymentService
