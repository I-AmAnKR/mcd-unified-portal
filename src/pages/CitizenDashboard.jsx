import { useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'

function CitizenDashboard({ theme, toggleTheme }) {
    const navigate = useNavigate()
    const location = useLocation()
    const [activeTab, setActiveTab] = useState('home')

    const services = [
        {
            id: 'property-tax',
            title: 'Property Tax',
            icon: '🏠',
            description: 'View dues, pay taxes, download receipts',
            color: 'hsl(210, 100%, 50%)',
            badge: '₹2,450 Due'
        },
        {
            id: 'certificates',
            title: 'Certificates',
            icon: '📄',
            description: 'Birth, Death, Marriage certificates',
            color: 'hsl(145, 65%, 45%)',
            badge: null
        },
        {
            id: 'licenses',
            title: 'Licenses',
            icon: '📋',
            description: 'Trade, Health, Factory licenses',
            color: 'hsl(280, 70%, 55%)',
            badge: null
        },
        {
            id: 'grievances',
            title: 'MCD 311',
            icon: '📢',
            description: 'File complaints and track status',
            color: 'hsl(0, 85%, 55%)',
            badge: '2 Active'
        }
    ]

    const recentTransactions = [
        { id: 1, type: 'Property Tax', amount: '₹5,000', date: '2026-01-05', status: 'Completed' },
        { id: 2, type: 'Birth Certificate', amount: '₹50', date: '2025-12-28', status: 'Completed' },
        { id: 3, type: 'Trade License', amount: '₹1,200', date: '2025-12-15', status: 'Pending' }
    ]

    const activeGrievances = [
        { id: 'GRV001', title: 'Garbage not collected', area: 'Sector 12', status: 'In Progress', date: '2026-01-07' },
        { id: 'GRV002', title: 'Street light not working', area: 'Block A', status: 'Assigned', date: '2026-01-06' }
    ]

    const handleLogout = () => {
        navigate('/')
    }

    const handleServiceClick = (serviceId) => {
        navigate(`/citizen/${serviceId}`)
    }

    return (
        <div className="citizen-dashboard">
            {/* Top Navbar */}
            <nav className="navbar">
                <div className="container">
                    <div className="navbar-container">
                        <div className="navbar-brand">
                            <span style={{ fontSize: '1.5rem' }}>👤</span>
                            <span>Citizen Portal</span>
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
                                <span style={{ fontSize: '1.5rem' }}>👤</span>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.875rem' }}>Rajesh Kumar</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
                                        Property ID: DL-123456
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
                {/* Welcome Banner */}
                <div className="card card-glass mb-8" style={{
                    background: 'linear-gradient(135deg, hsl(210, 100%, 95%), hsl(280, 70%, 95%))',
                    border: 'none'
                }}>
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 style={{ marginBottom: 'var(--space-2)' }}>Welcome back, Rajesh! 👋</h2>
                            <p className="text-secondary" style={{ marginBottom: 0 }}>
                                Here's what's happening with your municipal services
                            </p>
                        </div>
                        <div className="hide-mobile" style={{ fontSize: '5rem' }}>🏛️</div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-4 mb-8">
                    <div className="card text-center">
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>💰</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-danger)' }}>
                            ₹2,450
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                            Tax Due
                        </p>
                    </div>

                    <div className="card text-center">
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>📄</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-success)' }}>
                            3
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                            Certificates
                        </p>
                    </div>

                    <div className="card text-center">
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>📢</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-warning)' }}>
                            2
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                            Active Complaints
                        </p>
                    </div>

                    <div className="card text-center">
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>✓</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                            12
                        </div>
                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                            Completed
                        </p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="mb-8">
                    <h3 className="mb-4">Municipal Services</h3>
                    <div className="grid grid-cols-2">
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className="card"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleServiceClick(service.id)}
                            >
                                <div className="flex items-center gap-4">
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: 'var(--radius-lg)',
                                        background: service.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '2rem'
                                    }}>
                                        {service.icon}
                                    </div>

                                    <div style={{ flex: 1 }}>
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 style={{ margin: 0 }}>{service.title}</h4>
                                            {service.badge && (
                                                <span className="badge badge-warning">{service.badge}</span>
                                            )}
                                        </div>
                                        <p className="text-secondary" style={{ margin: 0, fontSize: '0.875rem' }}>
                                            {service.description}
                                        </p>
                                    </div>

                                    <div style={{ fontSize: '1.5rem', color: 'var(--color-text-tertiary)' }}>
                                        →
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-2">
                    {/* Recent Transactions */}
                    <div className="card">
                        <div className="card-header">
                            <h4 style={{ margin: 0 }}>Recent Transactions</h4>
                        </div>
                        <div className="card-body">
                            {recentTransactions.map((transaction) => (
                                <div
                                    key={transaction.id}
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
                                            {transaction.type}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)' }}>
                                            {transaction.date}
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: '700', marginBottom: 'var(--space-1)' }}>
                                            {transaction.amount}
                                        </div>
                                        <span className={`badge ${transaction.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                                            {transaction.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="card-footer">
                            <button className="btn btn-outline btn-sm w-full">
                                View All Transactions →
                            </button>
                        </div>
                    </div>

                    {/* Active Grievances */}
                    <div className="card">
                        <div className="card-header">
                            <h4 style={{ margin: 0 }}>Active Grievances</h4>
                        </div>
                        <div className="card-body">
                            {activeGrievances.map((grievance) => (
                                <div
                                    key={grievance.id}
                                    style={{
                                        padding: 'var(--space-3) 0',
                                        borderBottom: '1px solid var(--color-border-light)'
                                    }}
                                >
                                    <div className="flex justify-between items-center mb-2">
                                        <span style={{ fontWeight: '600', fontSize: '0.875rem', color: 'var(--color-primary)' }}>
                                            {grievance.id}
                                        </span>
                                        <span className={`badge ${grievance.status === 'In Progress' ? 'badge-warning' : 'badge-primary'}`}>
                                            {grievance.status}
                                        </span>
                                    </div>
                                    <div style={{ fontWeight: '600', marginBottom: 'var(--space-1)' }}>
                                        {grievance.title}
                                    </div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-tertiary)' }}>
                                        📍 {grievance.area} • {grievance.date}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="card-footer">
                            <button className="btn btn-primary btn-sm w-full">
                                + File New Complaint
                            </button>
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
                        <span>Home</span>
                    </div>
                    <div
                        className={`bottom-nav-item ${activeTab === 'services' ? 'active' : ''}`}
                        onClick={() => setActiveTab('services')}
                    >
                        <span className="bottom-nav-icon">📊</span>
                        <span>Services</span>
                    </div>
                    <div
                        className={`bottom-nav-item ${activeTab === 'payments' ? 'active' : ''}`}
                        onClick={() => setActiveTab('payments')}
                    >
                        <span className="bottom-nav-icon">💳</span>
                        <span>Payments</span>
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

export default CitizenDashboard
