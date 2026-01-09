import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import LandingPage from './pages/LandingPage'
import CitizenDashboard from './pages/CitizenDashboard'
import ContractorDashboard from './pages/ContractorDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'

function App() {
    const [theme, setTheme] = useState('light')

    useEffect(() => {
        // Check for saved theme preference or default to 'light'
        const savedTheme = localStorage.getItem('theme') || 'light'
        setTheme(savedTheme)
        document.documentElement.setAttribute('data-theme', savedTheme)
    }, [])

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        setTheme(newTheme)
        localStorage.setItem('theme', newTheme)
        document.documentElement.setAttribute('data-theme', newTheme)
    }

    return (
        <div className="app">
            <Routes>
                <Route path="/" element={<LandingPage theme={theme} toggleTheme={toggleTheme} />} />
                <Route path="/login/:role" element={<Login />} />
                <Route path="/citizen/*" element={<CitizenDashboard theme={theme} toggleTheme={toggleTheme} />} />
                <Route path="/contractor/*" element={<ContractorDashboard theme={theme} toggleTheme={toggleTheme} />} />
                <Route path="/admin/*" element={<AdminDashboard theme={theme} toggleTheme={toggleTheme} />} />
            </Routes>
        </div>
    )
}

export default App
