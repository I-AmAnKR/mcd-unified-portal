import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LandingPage({ theme, toggleTheme }) {
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = useState('')

    const roleCards = [
        {
            id: 'citizen',
            title: 'Citizen Portal',
            icon: '👤',
            description: 'Access municipal services, pay taxes, and file grievances',
            color1: 'hsl(210, 100%, 50%)',
            color2: 'hsl(200, 90%, 50%)',
            features: [
                'Pay Property Tax Online',
                'Apply for Certificates',
                'File Complaints (MCD 311)',
                'Track Application Status',
                'Download Receipts'
            ],
            cta: 'Citizen Login'
        },
        {
            id: 'contractor',
            title: 'Contractor Portal',
            icon: '🏗️',
            description: 'Manage tenders, parking lots, and billing operations',
            color1: 'hsl(280, 70%, 55%)',
            color2: 'hsl(260, 65%, 50%)',
            features: [
                'View & Bid on Tenders',
                'Manage Parking Lots',
                'Track Vehicle Entry/Exit',
                'Submit Bills & Invoices',
                'Real-time Revenue Dashboard'
            ],
            cta: 'Contractor Login'
        },
        {
            id: 'admin',
            title: 'Official Portal',
            icon: '🏛️',
            description: 'Monitor operations, process applications, and manage enforcement',
            color1: 'hsl(340, 85%, 55%)',
            color2: 'hsl(0, 85%, 55%)',
            features: [
                'Process Applications',
                'Evaluate Tenders',
                'Monitor Parking Violations',
                'Analytics & Reports',
                'Command Center Dashboard'
            ],
            cta: 'Official Login'
        }
    ]

    const quickActions = [
        { label: 'Download Birth Certificate', icon: '📄' },
        { label: 'Verify Receipt', icon: '✓' },
        { label: 'Track Complaint', icon: '🔍' },
        { label: 'Find Parking', icon: '🅿️' }
    ]

    const handleRoleClick = (roleId) => {
        navigate(`/login/${roleId}`)
    }

    const handleSearch = (e) => {
        e.preventDefault()
        // Search functionality to be implemented
        console.log('Searching for:', searchQuery)
    }

    return (
        <div className="landing-page">
            {/* Navbar */}
            <nav className="navbar">
                <div className="container">
                    <div className="navbar-container">
                        <div className="navbar-brand">
                            <span style={{ fontSize: '2rem' }}>🏛️</span>
                            <span>MCD Portal</span>
                        </div>

                        <ul className="navbar-menu hide-mobile">
                            <li><a href="#services" className="navbar-link">Services</a></li>
                            <li><a href="#about" className="navbar-link">About</a></li>
                            <li><a href="#contact" className="navbar-link">Contact</a></li>
                            <li>
                                <button
                                    onClick={toggleTheme}
                                    className="btn btn-icon"
                                    style={{ background: 'var(--color-bg-tertiary)' }}
                                >
                                    {theme === 'light' ? '🌙' : '☀️'}
                                </button>
                            </li>
                        </ul>

                        <div className="flex items-center gap-4 hide-desktop">
                            <button
                                onClick={toggleTheme}
                                className="btn btn-icon"
                                style={{ background: 'var(--color-bg-tertiary)' }}
                            >
                                {theme === 'light' ? '🌙' : '☀️'}
                            </button>
                            <select
                                className="input"
                                style={{ width: 'auto', padding: 'var(--space-2) var(--space-3)' }}
                            >
                                <option>EN</option>
                                <option>HI</option>
                            </select>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content animate-fade-in">
                        <h1 className="hero-title">
                            Municipal Corporation of Delhi
                        </h1>
                        <p className="hero-subtitle">
                            Unified Digital Platform for Citizens, Contractors, and Officials
                        </p>

                        {/* Universal Search Bar */}
                        <form onSubmit={handleSearch} className="search-bar">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="What service are you looking for? (e.g., Pay Tax, Tender 2024)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </form>

                        {/* Quick Actions */}
                        <div className="flex justify-center gap-4 flex-wrap" style={{ marginBottom: 'var(--space-8)' }}>
                            {quickActions.map((action, index) => (
                                <button
                                    key={index}
                                    className="btn btn-outline btn-sm"
                                    style={{ borderRadius: 'var(--radius-full)' }}
                                >
                                    <span>{action.icon}</span>
                                    <span className="hide-mobile">{action.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Helpline Banner */}
                        <div className="alert alert-info" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            <strong>24/7 Helpline:</strong> 📞 1800-XXX-XXXX |
                            <strong> Emergency:</strong> 🚨 311
                        </div>
                    </div>
                </div>
            </section>

            {/* Tri-Gate Role Selection */}
            <section className="section" id="services">
                <div className="container">
                    <div className="text-center mb-8">
                        <h2>Choose Your Portal</h2>
                        <p className="text-secondary">Select the portal that matches your role</p>
                    </div>

                    <div className="role-cards">
                        {roleCards.map((card, index) => (
                            <div
                                key={card.id}
                                className="role-card animate-fade-in"
                                style={{
                                    '--card-color-1': card.color1,
                                    '--card-color-2': card.color2,
                                    animationDelay: `${index * 0.1}s`
                                }}
                            >
                                <div className="role-card-icon">
                                    <span>{card.icon}</span>
                                </div>

                                <h3 className="role-card-title">{card.title}</h3>
                                <p className="role-card-description">{card.description}</p>

                                <ul className="role-card-features">
                                    {card.features.map((feature, idx) => (
                                        <li key={idx}>{feature}</li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => handleRoleClick(card.id)}
                                    className="btn btn-primary w-full btn-lg"
                                    style={{
                                        background: `linear-gradient(135deg, ${card.color1}, ${card.color2})`
                                    }}
                                >
                                    {card.cta} →
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section" style={{ background: 'var(--color-bg-secondary)' }}>
                <div className="container">
                    <div className="text-center mb-8">
                        <h2>Why Choose MCD Digital Portal?</h2>
                        <p className="text-secondary">Modern, secure, and efficient municipal services</p>
                    </div>

                    <div className="grid grid-cols-4">
                        <div className="card text-center">
                            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>⚡</div>
                            <h4>Fast & Efficient</h4>
                            <p className="text-secondary">Complete transactions in minutes, not hours</p>
                        </div>

                        <div className="card text-center">
                            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>🔒</div>
                            <h4>Secure & Safe</h4>
                            <p className="text-secondary">Bank-grade encryption for all transactions</p>
                        </div>

                        <div className="card text-center">
                            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>📱</div>
                            <h4>Mobile Friendly</h4>
                            <p className="text-secondary">Access from anywhere, anytime</p>
                        </div>

                        <div className="card text-center">
                            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>🤖</div>
                            <h4>AI Powered</h4>
                            <p className="text-secondary">Smart automation and fraud detection</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-cols-4">
                        <div className="text-center">
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                marginBottom: 'var(--space-2)'
                            }}>
                                10L+
                            </div>
                            <p className="text-secondary font-semibold">Active Citizens</p>
                        </div>

                        <div className="text-center">
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, var(--color-success), var(--color-info))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                marginBottom: 'var(--space-2)'
                            }}>
                                5000+
                            </div>
                            <p className="text-secondary font-semibold">Registered Contractors</p>
                        </div>

                        <div className="text-center">
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, var(--color-warning), var(--color-danger))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                marginBottom: 'var(--space-2)'
                            }}>
                                ₹500Cr+
                            </div>
                            <p className="text-secondary font-semibold">Annual Revenue</p>
                        </div>

                        <div className="text-center">
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, var(--color-secondary), var(--color-danger))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                marginBottom: 'var(--space-2)'
                            }}>
                                24/7
                            </div>
                            <p className="text-secondary font-semibold">Service Availability</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                background: 'var(--color-bg-tertiary)',
                padding: 'var(--space-12) 0',
                borderTop: '1px solid var(--color-border-light)'
            }}>
                <div className="container">
                    <div className="grid grid-cols-4">
                        <div>
                            <h4 className="mb-4">About MCD</h4>
                            <ul style={{ listStyle: 'none' }}>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">About Us</a>
                                </li>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">Contact</a>
                                </li>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">Careers</a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-4">Services</h4>
                            <ul style={{ listStyle: 'none' }}>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">Property Tax</a>
                                </li>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">Certificates</a>
                                </li>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">Licenses</a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-4">Legal</h4>
                            <ul style={{ listStyle: 'none' }}>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">Privacy Policy</a>
                                </li>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">Terms of Service</a>
                                </li>
                                <li style={{ marginBottom: 'var(--space-2)' }}>
                                    <a href="#" className="text-secondary">RTI</a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-4">Connect</h4>
                            <div className="flex gap-4">
                                <button className="btn btn-icon" style={{ fontSize: '1.5rem' }}>📘</button>
                                <button className="btn btn-icon" style={{ fontSize: '1.5rem' }}>🐦</button>
                                <button className="btn btn-icon" style={{ fontSize: '1.5rem' }}>📸</button>
                                <button className="btn btn-icon" style={{ fontSize: '1.5rem' }}>▶️</button>
                            </div>
                        </div>
                    </div>

                    <div style={{
                        marginTop: 'var(--space-8)',
                        paddingTop: 'var(--space-8)',
                        borderTop: '1px solid var(--color-border-light)',
                        textAlign: 'center',
                        color: 'var(--color-text-tertiary)'
                    }}>
                        <p>© 2026 Municipal Corporation of Delhi. All rights reserved.</p>
                        <p style={{ marginTop: 'var(--space-2)', fontSize: '0.875rem' }}>
                            Best viewed in Chrome, Firefox, Safari, or Edge | Accessibility Options Available
                        </p>
                    </div>
                </div>
            </footer>

            {/* Mobile Bottom Navigation */}
            <div className="bottom-nav hide-desktop">
                <div className="bottom-nav-container">
                    <div className="bottom-nav-item active">
                        <span className="bottom-nav-icon">🏠</span>
                        <span>Home</span>
                    </div>
                    <div className="bottom-nav-item">
                        <span className="bottom-nav-icon">🔍</span>
                        <span>Search</span>
                    </div>
                    <div className="bottom-nav-item">
                        <span className="bottom-nav-icon">📊</span>
                        <span>Services</span>
                    </div>
                    <div className="bottom-nav-item">
                        <span className="bottom-nav-icon">👤</span>
                        <span>Profile</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LandingPage
