import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function ContractorDashboard({ theme, toggleTheme }) {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('home')
    const [isOnDuty, setIsOnDuty] = useState(false)
    const [currentCars, setCurrentCars] = useState(42)
    const [maxCapacity] = useState(100)
    const [todayRevenue, setTodayRevenue] = useState(8400)
    const [entryMode, setEntryMode] = useState('manual') // 'manual' or 'auto'

    const occupancyPercentage = (currentCars / maxCapacity) * 100

    const getStatusColor = () => {
        if (occupancyPercentage >= 100) return 'var(--color-danger)'
        if (occupancyPercentage >= 80) return 'var(--color-warning)'
        return 'var(--color-success)'
    }

    const getStatusText = () => {
        if (occupancyPercentage >= 100) return 'FULL'
        if (occupancyPercentage >= 80) return 'NEAR CAPACITY'
        return 'AVAILABLE'
    }

    const handleVehicleEntry = () => {
        if (currentCars < maxCapacity) {
            setCurrentCars(prev => prev + 1)
            setTodayRevenue(prev => prev + 20)
        } else {
            alert('⚠️ Parking lot is FULL! Cannot accept more vehicles.')
        }
    }

    const handleVehicleExit = () => {
        if (currentCars > 0) {
            setCurrentCars(prev => prev - 1)
        }
    }

    const handleStartShift = () => {
        setIsOnDuty(true)
    }

    const handleEndShift = () => {
        if (confirm('Are you sure you want to end your shift?')) {
            setIsOnDuty(false)
        }
    }

    const handleLogout = () => {
        navigate('/')
    }

    const tenders = [
        { id: 'NIT-2026-001', title: 'Road Construction - Sector 15', deadline: '2026-01-20', status: 'Open' },
        { id: 'NIT-2026-002', title: 'Parking Lot Management - Zone A', deadline: '2026-01-25', status: 'Open' },
        { id: 'NIT-2025-089', title: 'Waste Management Contract', deadline: '2026-01-15', status: 'Submitted' }
    ]

    const recentActivity = [
        { time: '14:35', action: 'Vehicle Entry', plate: 'DL-3C-AB-1234', amount: '+₹20' },
        { time: '14:28', action: 'Vehicle Exit', plate: 'DL-7D-XY-5678', amount: '₹60' },
        { time: '14:15', action: 'Vehicle Entry', plate: 'DL-1A-CD-9012', amount: '+₹20' },
        { time: '14:02', action: 'Vehicle Exit', plate: 'HR-26-EF-3456', amount: '₹40' }
    ]

    return (
        <div className="contractor-dashboard">
            {/* Top Navbar */}
            <nav className="navbar">
                <div className="container">
                    <div className="navbar-container">
                        <div className="navbar-brand">
                            <span style={{ fontSize: '1.5rem' }}>🏗️</span>
                            <span>Contractor Portal</span>
                        </div>

                        <div className="flex items-center gap-4">
                            {isOnDuty && (
                                <div className="badge badge-success hide-mobile" style={{
                                    padding: 'var(--space-2) var(--space-4)',
                                    fontSize: '0.875rem',
                                    animation: 'pulse 2s infinite'
                                }}>
                                    ● ON DUTY
                                </div>
                            )}

                            <button
                                onClick={toggleTheme}
                                className="btn btn-icon hide-mobile"
                                style={{ background: 'var(--color-bg-tertiary)' }}
                            >
                                {theme === 'light' ? '🌙' : '☀️'}
                            </button>

                            <div className="hide-mobile" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-2) var(--space-4)',
                                background: 'var(--color-bg-secondary)',
                                borderRadius: 'var(--radius-lg)'
                            }}>
                                <span style={{ fontSize: '1.5rem' }}>👷</span>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.875rem' }}>Amit Sharma</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
                                        License: CTR-A-12345
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="btn btn-outline btn-sm hide-mobile"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="container section">
                {/* Shift Control */}
                {!isOnDuty ? (
                    <div className="card mb-8" style={{
                        background: 'linear-gradient(135deg, hsl(280, 70%, 95%), hsl(340, 85%, 95%))',
                        border: 'none',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ marginBottom: 'var(--space-4)' }}>Ready to start your shift?</h3>
                        <p className="text-secondary mb-6">
                            Click below to log your duty hours and start managing the parking lot
                        </p>
                        <button
                            onClick={handleStartShift}
                            className="btn btn-primary btn-lg"
                            style={{ background: 'linear-gradient(135deg, var(--color-success), hsl(145, 65%, 35%))' }}
                        >
                            🚀 Start Shift
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Live Capacity Dashboard */}
                        <div className="card mb-8" style={{
                            background: `linear-gradient(135deg, ${getStatusColor()}15, ${getStatusColor()}05)`,
                            border: `2px solid ${getStatusColor()}`
                        }}>
                            <div className="text-center mb-6">
                                <div style={{
                                    fontSize: '1.25rem',
                                    fontWeight: '700',
                                    color: getStatusColor(),
                                    marginBottom: 'var(--space-2)',
                                    letterSpacing: '2px'
                                }}>
                                    {getStatusText()}
                                </div>
                                <div style={{
                                    fontSize: '4rem',
                                    fontWeight: '800',
                                    lineHeight: 1,
                                    marginBottom: 'var(--space-4)'
                                }}>
                                    <span style={{ color: getStatusColor() }}>{currentCars}</span>
                                    <span style={{ fontSize: '2rem', color: 'var(--color-text-tertiary)' }}> / {maxCapacity}</span>
                                </div>
                                <div style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)' }}>
                                    {maxCapacity - currentCars} spots available
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div style={{
                                width: '100%',
                                height: '20px',
                                background: 'var(--color-border-light)',
                                borderRadius: 'var(--radius-full)',
                                overflow: 'hidden',
                                marginBottom: 'var(--space-6)'
                            }}>
                                <div style={{
                                    width: `${occupancyPercentage}%`,
                                    height: '100%',
                                    background: getStatusColor(),
                                    transition: 'width 0.3s ease',
                                    borderRadius: 'var(--radius-full)'
                                }}></div>
                            </div>

                            {/* Entry/Exit Controls */}
                            <div className="grid grid-cols-2 mb-6">
                                <button
                                    onClick={handleVehicleEntry}
                                    className="btn btn-lg"
                                    disabled={currentCars >= maxCapacity}
                                    style={{
                                        background: 'var(--color-success)',
                                        color: 'white',
                                        fontSize: '1.5rem',
                                        padding: 'var(--space-6)'
                                    }}
                                >
                                    <div>
                                        <div style={{ fontSize: '3rem', marginBottom: 'var(--space-2)' }}>+</div>
                                        <div style={{ fontSize: '1rem' }}>Vehicle Entry</div>
                                    </div>
                                </button>

                                <button
                                    onClick={handleVehicleExit}
                                    className="btn btn-lg"
                                    disabled={currentCars <= 0}
                                    style={{
                                        background: 'var(--color-danger)',
                                        color: 'white',
                                        fontSize: '1.5rem',
                                        padding: 'var(--space-6)'
                                    }}
                                >
                                    <div>
                                        <div style={{ fontSize: '3rem', marginBottom: 'var(--space-2)' }}>-</div>
                                        <div style={{ fontSize: '1rem' }}>Vehicle Exit</div>
                                    </div>
                                </button>
                            </div>

                            {/* Mode Toggle */}
                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={() => setEntryMode('manual')}
                                    className={`btn ${entryMode === 'manual' ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    ✋ Manual Mode
                                </button>
                                <button
                                    onClick={() => setEntryMode('auto')}
                                    className={`btn ${entryMode === 'auto' ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    📷 Auto Mode
                                </button>
                            </div>

                            {entryMode === 'auto' && (
                                <div className="alert alert-info mt-4">
                                    <strong>Auto Mode Active:</strong> Camera/Sensor connected. Vehicles are being counted automatically.
                                </div>
                            )}
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-4 mb-8">
                            <div className="card text-center">
                                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>💰</div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-success)' }}>
                                    ₹{todayRevenue.toLocaleString()}
                                </div>
                                <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                                    Today's Revenue
                                </p>
                            </div>

                            <div className="card text-center">
                                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>🚗</div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                                    {currentCars}
                                </div>
                                <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                                    Current Vehicles
                                </p>
                            </div>

                            <div className="card text-center">
                                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>📊</div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-warning)' }}>
                                    {Math.round(occupancyPercentage)}%
                                </div>
                                <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                                    Occupancy Rate
                                </p>
                            </div>

                            <div className="card text-center">
                                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>⏱️</div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-info)' }}>
                                    6.5h
                                </div>
                                <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                                    Shift Duration
                                </p>
                            </div>
                        </div>

                        {/* Two Column Layout */}
                        <div className="grid grid-cols-2 mb-8">
                            {/* Recent Activity */}
                            <div className="card">
                                <div className="card-header">
                                    <h4 style={{ margin: 0 }}>Recent Activity</h4>
                                </div>
                                <div className="card-body">
                                    {recentActivity.map((activity, index) => (
                                        <div
                                            key={index}
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                padding: 'var(--space-3) 0',
                                                borderBottom: '1px solid var(--color-border-light)'
                                            }}
                                        >
                                            <div>
                                                <div style={{ fontWeight: '600', marginBottom: 'var(--space-1)' }}>
                                                    {activity.action === 'Vehicle Entry' ? '🟢' : '🔴'} {activity.action}
                                                </div>
                                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)' }}>
                                                    {activity.plate} • {activity.time}
                                                </div>
                                            </div>
                                            <div style={{
                                                fontWeight: '700',
                                                color: activity.action === 'Vehicle Entry' ? 'var(--color-success)' : 'var(--color-text-primary)'
                                            }}>
                                                {activity.amount}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="card">
                                <div className="card-header">
                                    <h4 style={{ margin: 0 }}>Quick Actions</h4>
                                </div>
                                <div className="card-body">
                                    <button className="btn btn-outline w-full mb-3">
                                        📸 Upload Proof Photo
                                    </button>
                                    <button className="btn btn-outline w-full mb-3">
                                        📊 View Daily Report
                                    </button>
                                    <button className="btn btn-outline w-full mb-3">
                                        💳 Submit Bill/Invoice
                                    </button>
                                    <button className="btn btn-outline w-full mb-3">
                                        🔔 Report Issue
                                    </button>
                                </div>
                                <div className="card-footer">
                                    <button
                                        onClick={handleEndShift}
                                        className="btn btn-danger w-full"
                                    >
                                        ⏹️ End Shift
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* Tenders Section */}
                <div className="card">
                    <div className="card-header">
                        <div className="flex justify-between items-center">
                            <h4 style={{ margin: 0 }}>Available Tenders</h4>
                            <button className="btn btn-primary btn-sm">View All →</button>
                        </div>
                    </div>
                    <div className="card-body">
                        {tenders.map((tender) => (
                            <div
                                key={tender.id}
                                style={{
                                    padding: 'var(--space-4)',
                                    background: 'var(--color-bg-secondary)',
                                    borderRadius: 'var(--radius-lg)',
                                    marginBottom: 'var(--space-3)'
                                }}
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <span style={{ fontWeight: '600', fontSize: '0.875rem', color: 'var(--color-primary)' }}>
                                        {tender.id}
                                    </span>
                                    <span className={`badge ${tender.status === 'Open' ? 'badge-success' : 'badge-warning'}`}>
                                        {tender.status}
                                    </span>
                                </div>
                                <h5 style={{ marginBottom: 'var(--space-2)' }}>{tender.title}</h5>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)' }}>
                                    📅 Deadline: {tender.deadline}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="bottom-nav">
                <div className="bottom-nav-container">
                    <div
                        className={`bottom-nav-item ${activeTab === 'home' ? 'active' : ''}`}
                        onClick={() => setActiveTab('home')}
                    >
                        <span className="bottom-nav-icon">🏠</span>
                        <span>Home</span>
                    </div>
                    <div
                        className={`bottom-nav-item ${activeTab === 'parking' ? 'active' : ''}`}
                        onClick={() => setActiveTab('parking')}
                    >
                        <span className="bottom-nav-icon">🅿️</span>
                        <span>Parking</span>
                    </div>
                    <div
                        className={`bottom-nav-item ${activeTab === 'tenders' ? 'active' : ''}`}
                        onClick={() => setActiveTab('tenders')}
                    >
                        <span className="bottom-nav-icon">📋</span>
                        <span>Tenders</span>
                    </div>
                    <div
                        className={`bottom-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        <span className="bottom-nav-icon">👤</span>
                        <span>Profile</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContractorDashboard
