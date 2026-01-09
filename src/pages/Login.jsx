import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function Login() {
    const { role } = useParams()
    const navigate = useNavigate()
    const [step, setStep] = useState('phone') // 'phone' or 'otp'
    const [phoneNumber, setPhoneNumber] = useState('')
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [loading, setLoading] = useState(false)

    const roleConfig = {
        citizen: {
            title: 'Citizen Login',
            icon: '👤',
            color: 'hsl(210, 100%, 50%)',
            subtitle: 'Access your municipal services'
        },
        contractor: {
            title: 'Contractor Login',
            icon: '🏗️',
            color: 'hsl(280, 70%, 55%)',
            subtitle: 'Manage tenders and parking operations'
        },
        admin: {
            title: 'Official Login',
            icon: '🏛️',
            color: 'hsl(340, 85%, 55%)',
            subtitle: 'Administrative access'
        }
    }

    const config = roleConfig[role] || roleConfig.citizen

    const handleSendOTP = (e) => {
        e.preventDefault()
        if (phoneNumber.length === 10) {
            setLoading(true)
            // Simulate API call
            setTimeout(() => {
                setLoading(false)
                setStep('otp')
            }, 1500)
        }
    }

    const handleOTPChange = (index, value) => {
        if (value.length <= 1 && /^\d*$/.test(value)) {
            const newOtp = [...otp]
            newOtp[index] = value
            setOtp(newOtp)

            // Auto-focus next input
            if (value && index < 5) {
                document.getElementById(`otp-${index + 1}`).focus()
            }
        }
    }

    const handleVerifyOTP = (e) => {
        e.preventDefault()
        const otpValue = otp.join('')
        if (otpValue.length === 6) {
            setLoading(true)
            // Simulate API call
            setTimeout(() => {
                setLoading(false)
                navigate(`/${role}/dashboard`)
            }, 1500)
        }
    }

    const handleResendOTP = () => {
        setOtp(['', '', '', '', '', ''])
        // Simulate resend
        alert('OTP resent successfully!')
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, hsl(210, 100%, 95%) 0%, hsl(280, 70%, 95%) 100%)',
            padding: 'var(--space-4)'
        }}>
            <div className="card" style={{
                maxWidth: '450px',
                width: '100%',
                boxShadow: 'var(--shadow-2xl)'
            }}>
                {/* Header */}
                <div className="text-center mb-6">
                    <button
                        onClick={() => navigate('/')}
                        className="btn btn-sm btn-outline mb-4"
                        style={{ borderRadius: 'var(--radius-full)' }}
                    >
                        ← Back to Home
                    </button>

                    <div style={{
                        fontSize: '4rem',
                        marginBottom: 'var(--space-4)'
                    }}>
                        {config.icon}
                    </div>

                    <h2 style={{
                        color: config.color,
                        marginBottom: 'var(--space-2)'
                    }}>
                        {config.title}
                    </h2>
                    <p className="text-secondary">{config.subtitle}</p>
                </div>

                {/* Phone Number Step */}
                {step === 'phone' && (
                    <form onSubmit={handleSendOTP}>
                        <div className="input-group">
                            <label className="input-label">Mobile Number</label>
                            <div style={{ position: 'relative' }}>
                                <span style={{
                                    position: 'absolute',
                                    left: 'var(--space-4)',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--color-text-secondary)',
                                    fontWeight: '500'
                                }}>
                                    +91
                                </span>
                                <input
                                    type="tel"
                                    className="input"
                                    placeholder="Enter 10-digit mobile number"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                    style={{ paddingLeft: 'var(--space-12)' }}
                                    required
                                />
                            </div>
                            <p className="input-helper">
                                We'll send you a 6-digit OTP for verification
                            </p>
                        </div>

                        {role === 'citizen' && (
                            <div className="input-group">
                                <label className="input-label">Property ID (Optional)</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Enter your property ID"
                                />
                            </div>
                        )}

                        {role === 'contractor' && (
                            <div className="input-group">
                                <label className="input-label">License ID (Optional)</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Enter your contractor license ID"
                                />
                            </div>
                        )}

                        {role === 'admin' && (
                            <div className="input-group">
                                <label className="input-label">Employee ID</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Enter your employee ID"
                                    required
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary w-full btn-lg"
                            disabled={phoneNumber.length !== 10 || loading}
                            style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color})` }}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></span>
                                    Sending OTP...
                                </span>
                            ) : (
                                'Send OTP →'
                            )}
                        </button>
                    </form>
                )}

                {/* OTP Verification Step */}
                {step === 'otp' && (
                    <form onSubmit={handleVerifyOTP}>
                        <div className="alert alert-success mb-6">
                            <strong>OTP Sent!</strong> We've sent a 6-digit code to +91 {phoneNumber}
                        </div>

                        <div className="input-group">
                            <label className="input-label text-center">Enter OTP</label>
                            <div style={{
                                display: 'flex',
                                gap: 'var(--space-2)',
                                justifyContent: 'center',
                                marginBottom: 'var(--space-4)'
                            }}>
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        className="input"
                                        value={digit}
                                        onChange={(e) => handleOTPChange(index, e.target.value)}
                                        style={{
                                            width: '50px',
                                            height: '50px',
                                            textAlign: 'center',
                                            fontSize: '1.5rem',
                                            fontWeight: '600'
                                        }}
                                        maxLength="1"
                                    />
                                ))}
                            </div>

                            <div className="text-center">
                                <button
                                    type="button"
                                    onClick={handleResendOTP}
                                    className="text-primary"
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '0.875rem',
                                        textDecoration: 'underline'
                                    }}
                                >
                                    Didn't receive? Resend OTP
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-full btn-lg"
                            disabled={otp.join('').length !== 6 || loading}
                            style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color})` }}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></span>
                                    Verifying...
                                </span>
                            ) : (
                                'Verify & Login →'
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setStep('phone')
                                setOtp(['', '', '', '', '', ''])
                            }}
                            className="btn btn-outline w-full mt-4"
                        >
                            ← Change Phone Number
                        </button>
                    </form>
                )}

                {/* Security Notice */}
                <div className="mt-6 p-4" style={{
                    background: 'var(--color-bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.875rem'
                }}>
                    <div className="flex items-center gap-2 mb-2">
                        <span>🔒</span>
                        <strong>Secure Login</strong>
                    </div>
                    <p className="text-secondary" style={{ margin: 0 }}>
                        Your data is encrypted and protected. Never share your OTP with anyone.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
