import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AdminDashboard({ theme, toggleTheme }) {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('home')
    const [selectedZone, setSelectedZone] = useState('all')

    const parkingLots = [
        { id: 'PL-001', name: 'Connaught Place', zone: 'Central', current: 85, max: 100, status: 'warning', contractor: 'Amit Sharma', revenue: 12500 },
        { id: 'PL-002', name: 'Karol Bagh', zone: 'Central', current: 120, max: 100, status: 'violation', contractor: 'Rajesh Kumar', revenue: 15200 },
        { id: 'PL-003', name: 'Rohini Sector 7', zone: 'North', current: 45, max: 80, status: 'ok', contractor: 'Suresh Patel', revenue: 8900 },
        { id: 'PL-004', name: 'Dwarka Sector 10', zone: 'West', current: 0, max: 120, status: 'offline', contractor: 'Vikram Singh', revenue: 0 },
        { id: 'PL-005', name: 'Nehru Place', zone: 'South', current: 95, max: 150, status: 'ok', contractor: 'Anil Verma', revenue: 18700 }
    ]

    const pendingApplications = [
        { id: 'APP-001', type: 'Birth Certificate', applicant: 'Priya Sharma', date: '2026-01-08', priority: 'high' },
        { id: 'APP-002', type: 'Trade License', applicant: 'Mohit Gupta', date: '2026-01-07', priority: 'medium' },
        { id: 'APP-003', type: 'Property Tax Return', applicant: 'Sunita Devi', date: '2026-01-06', priority: 'low' }
    ]

    const violations = [
        { id: 'VIO-001', lot: 'Karol Bagh', type: 'Over Capacity', severity: 'high', time: '14:30', contractor: 'Rajesh Kumar' },
        { id: 'VIO-002', lot: 'Dwarka Sector 10', type: 'Offline/Suspicious', severity: 'critical', time: '12:15', contractor: 'Vikram Singh' }
    ]

    const revenueData = {
        today: 245000,
        week: 1680000,
        month: 6850000,
        target: 10000000
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'ok': return '🟢'
            case 'warning': return '🟡'
            case 'violation': return '🔴'
            case 'offline': return '⚫'
            default: return '⚪'
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'ok': return 'var(--color-success)'
            case 'warning': return 'var(--color-warning)'
            case 'violation': return 'var(--color-danger)'
            case 'offline': return 'var(--color-text-tertiary)'
            default: return 'var(--color-border)'
        }
    }

    const handleGenerateNotice = (violation) => {
        alert(`Generating Show Cause Notice for ${violation.id}...`)
    }

    const handleLogout = () => {
        navigate('/')
    }

    const filteredLots = selectedZone === 'all'
        ? parkingLots
        : parkingLots.filter(lot => lot.zone === selectedZone)

    return (
        <div className="admin-dashboard">
            {/* Top Navbar */}
            <nav className="navbar">
                <div className="container-fluid">
                    <div className="navbar-container">
                        <div className="navbar-brand">
                            <span style={{ fontSize: '1.5rem' }}>🏛️</span>
                            <span>Admin Command Center</span>
                        </div>

                        <div className="flex items-center gap-4">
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
                                <span style={{ fontSize: '1.5rem' }}>👨‍💼</span>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.875rem' }}>Dr. Anil Kumar</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
                                        Zone Admin - Central Delhi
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
            <div className="container-fluid section">
                {/* Alert Banner for Violations */}
                {violations.length > 0 && (
                    <div className="alert alert-danger mb-8" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <strong>⚠️ {violations.length} Active Violations Detected!</strong>
                            <span style={{ marginLeft: 'var(--space-4)' }}>
                                Immediate action required for parking lot compliance.
                            </span>
                        </div>
                        <button className="btn btn-sm" style={{ background: 'white', color: 'var(--color-danger)' }}>
                            View All →
                        </button>
                    </div>
                )}

                {/* Live Stats Ticker */}
                <div className="grid grid-cols-4 mb-8">
                    <div className="card text-center" style={{ background: 'linear-gradient(135deg, hsl(145, 65%, 95%), hsl(145, 65%, 90%))' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>💰</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--color-success)' }}>
                            ₹{(revenueData.today / 1000).toFixed(0)}K
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600' }}>
                            Today's Revenue
                        </p>
                    </div>

                    <div className="card text-center" style={{ background: 'linear-gradient(135deg, hsl(0, 85%, 95%), hsl(0, 85%, 90%))' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>🚨</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--color-danger)' }}>
                            {violations.length}
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600' }}>
                            Active Violations
                        </p>
                    </div>

                    <div className="card text-center" style={{ background: 'linear-gradient(135deg, hsl(210, 100%, 95%), hsl(210, 100%, 90%))' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>🚗</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--color-primary)' }}>
                            {parkingLots.reduce((sum, lot) => sum + lot.current, 0)}
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600' }}>
                            Active Vehicles
                        </p>
                    </div>

                    <div className="card text-center" style={{ background: 'linear-gradient(135deg, hsl(280, 70%, 95%), hsl(280, 70%, 90%))' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>📋</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--color-secondary)' }}>
                            {pendingApplications.length}
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600' }}>
                            Pending Applications
                        </p>
                    </div>
                </div>

                {/* Interactive Map Section */}
                <div className="card mb-8">
                    <div className="card-header">
                        <div className="flex justify-between items-center">
                            <h3 style={{ margin: 0 }}>Live Parking Lot Map</h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setSelectedZone('all')}
                                    className={`btn btn-sm ${selectedZone === 'all' ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    All Zones
                                </button>
                                <button
                                    onClick={() => setSelectedZone('North')}
                                    className={`btn btn-sm ${selectedZone === 'North' ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    North
                                </button>
                                <button
                                    onClick={() => setSelectedZone('South')}
                                    className={`btn btn-sm ${selectedZone === 'South' ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    South
                                </button>
                                <button
                                    onClick={() => setSelectedZone('Central')}
                                    className={`btn btn-sm ${selectedZone === 'Central' ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    Central
                                </button>
                                <button
                                    onClick={() => setSelectedZone('West')}
                                    className={`btn btn-sm ${selectedZone === 'West' ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    West
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        {/* Map Placeholder */}
                        <div style={{
                            height: '400px',
                            background: 'var(--color-bg-secondary)',
                            borderRadius: 'var(--radius-lg)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{ textAlign: 'center', zIndex: 1 }}>
                                <div style={{ fontSize: '4rem', marginBottom: 'var(--space-4)' }}>🗺️</div>
                                <h4>Interactive Map View</h4>
                                <p className="text-secondary">Real-time parking lot locations with status indicators</p>
                            </div>

                            {/* Simulated Map Pins */}
                            <div style={{ position: 'absolute', top: '20%', left: '30%', fontSize: '2rem' }}>
                                🟢
                            </div>
                            <div style={{ position: 'absolute', top: '40%', right: '25%', fontSize: '2rem' }}>
                                🔴
                            </div>
                            <div style={{ position: 'absolute', bottom: '30%', left: '50%', fontSize: '2rem' }}>
                                🟡
                            </div>
                            <div style={{ position: 'absolute', top: '60%', right: '40%', fontSize: '2rem' }}>
                                ⚫
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex justify-center gap-6 mt-4">
                            <div className="flex items-center gap-2">
                                <span>🟢</span>
                                <span className="text-secondary">Compliant</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>🟡</span>
                                <span className="text-secondary">Near Capacity</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>🔴</span>
                                <span className="text-secondary">Violation</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>⚫</span>
                                <span className="text-secondary">Offline</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-2 mb-8">
                    {/* Parking Lot Status */}
                    <div className="card">
                        <div className="card-header">
                            <h4 style={{ margin: 0 }}>Parking Lot Status</h4>
                        </div>
                        <div className="card-body" style={{ maxHeight: '500px', overflowY: 'auto' }}>
                            {filteredLots.map((lot) => (
                                <div
                                    key={lot.id}
                                    style={{
                                        padding: 'var(--space-4)',
                                        background: 'var(--color-bg-secondary)',
                                        borderRadius: 'var(--radius-lg)',
                                        marginBottom: 'var(--space-3)',
                                        border: `2px solid ${getStatusColor(lot.status)}`
                                    }}
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center gap-3">
                                            <span style={{ fontSize: '1.5rem' }}>{getStatusIcon(lot.status)}</span>
                                            <div>
                                                <div style={{ fontWeight: '700' }}>{lot.name}</div>
                                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)' }}>
                                                    {lot.id} • Zone: {lot.zone}
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                                                {lot.current}/{lot.max}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
                                                {Math.round((lot.current / lot.max) * 100)}% Full
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{
                                        width: '100%',
                                        height: '8px',
                                        background: 'var(--color-border-light)',
                                        borderRadius: 'var(--radius-full)',
                                        overflow: 'hidden',
                                        marginBottom: 'var(--space-3)'
                                    }}>
                                        <div style={{
                                            width: `${Math.min((lot.current / lot.max) * 100, 100)}%`,
                                            height: '100%',
                                            background: getStatusColor(lot.status),
                                            borderRadius: 'var(--radius-full)'
                                        }}></div>
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <div style={{ fontSize: '0.875rem' }}>
                                            👷 {lot.contractor}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--color-success)' }}>
                                            ₹{lot.revenue.toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Violations & Enforcement */}
                    <div>
                        <div className="card mb-4">
                            <div className="card-header">
                                <h4 style={{ margin: 0 }}>Active Violations</h4>
                            </div>
                            <div className="card-body">
                                {violations.map((violation) => (
                                    <div
                                        key={violation.id}
                                        style={{
                                            padding: 'var(--space-4)',
                                            background: 'hsla(0, 85%, 55%, 0.1)',
                                            border: '2px solid var(--color-danger)',
                                            borderRadius: 'var(--radius-lg)',
                                            marginBottom: 'var(--space-3)'
                                        }}
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <span style={{ fontWeight: '700', color: 'var(--color-danger)' }}>
                                                🚨 {violation.id}
                                            </span>
                                            <span className="badge badge-danger">
                                                {violation.severity.toUpperCase()}
                                            </span>
                                        </div>
                                        <div style={{ fontWeight: '600', marginBottom: 'var(--space-2)' }}>
                                            {violation.lot}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
                                            Type: {violation.type} • Time: {violation.time}
                                        </div>
                                        <button
                                            onClick={() => handleGenerateNotice(violation)}
                                            className="btn btn-danger btn-sm w-full"
                                        >
                                            📄 Generate Show Cause Notice
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-header">
                                <h4 style={{ margin: 0 }}>Pending Applications</h4>
                            </div>
                            <div className="card-body">
                                {pendingApplications.map((app) => (
                                    <div
                                        key={app.id}
                                        style={{
                                            padding: 'var(--space-3)',
                                            borderBottom: '1px solid var(--color-border-light)'
                                        }}
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <span style={{ fontWeight: '600', fontSize: '0.875rem', color: 'var(--color-primary)' }}>
                                                {app.id}
                                            </span>
                                            <span className={`badge ${app.priority === 'high' ? 'badge-danger' :
                                                    app.priority === 'medium' ? 'badge-warning' : 'badge-primary'
                                                }`}>
                                                {app.priority}
                                            </span>
                                        </div>
                                        <div style={{ fontWeight: '600', marginBottom: 'var(--space-1)' }}>
                                            {app.type}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)' }}>
                                            {app.applicant} • {app.date}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="card-footer">
                                <button className="btn btn-primary btn-sm w-full">
                                    View All Applications →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Revenue Analytics */}
                <div className="card">
                    <div className="card-header">
                        <h3 style={{ margin: 0 }}>Revenue Analytics</h3>
                    </div>
                    <div className="card-body">
                        <div className="grid grid-cols-4 mb-6">
                            <div className="text-center">
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>
                                    Today
                                </div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-success)' }}>
                                    ₹{(revenueData.today / 1000).toFixed(0)}K
                                </div>
                            </div>
                            <div className="text-center">
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>
                                    This Week
                                </div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-info)' }}>
                                    ₹{(revenueData.week / 100000).toFixed(1)}L
                                </div>
                            </div>
                            <div className="text-center">
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>
                                    This Month
                                </div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                                    ₹{(revenueData.month / 100000).toFixed(1)}L
                                </div>
                            </div>
                            <div className="text-center">
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>
                                    Monthly Target
                                </div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-secondary)' }}>
                                    ₹{(revenueData.target / 10000000).toFixed(0)}Cr
                                </div>
                            </div>
                        </div>

                        {/* Progress to Target */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span style={{ fontWeight: '600' }}>Progress to Monthly Target</span>
                                <span style={{ fontWeight: '700', color: 'var(--color-primary)' }}>
                                    {Math.round((revenueData.month / revenueData.target) * 100)}%
                                </span>
                            </div>
                            <div style={{
                                width: '100%',
                                height: '24px',
                                background: 'var(--color-border-light)',
                                borderRadius: 'var(--radius-full)',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    width: `${(revenueData.month / revenueData.target) * 100}%`,
                                    height: '100%',
                                    background: 'linear-gradient(90deg, var(--color-success), var(--color-primary))',
                                    borderRadius: 'var(--radius-full)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'flex-end',
                                    paddingRight: 'var(--space-3)',
                                    color: 'white',
                                    fontSize: '0.75rem',
                                    fontWeight: '700'
                                }}>
                                    ₹{(revenueData.month / 100000).toFixed(1)}L
                                </div>
                            </div>
                        </div>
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
                        <span>Dashboard</span>
                    </div>
                    <div
                        className={`bottom-nav-item ${activeTab === 'map' ? 'active' : ''}`}
                        onClick={() => setActiveTab('map')}
                    >
                        <span className="bottom-nav-icon">🗺️</span>
                        <span>Map</span>
                    </div>
                    <div
                        className={`bottom-nav-item ${activeTab === 'apps' ? 'active' : ''}`}
                        onClick={() => setActiveTab('apps')}
                    >
                        <span className="bottom-nav-icon">📋</span>
                        <span>Applications</span>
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

export default AdminDashboard
