import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import DashboardStudent from './pages/DashboardStudent'
import DashboardFaculty from './pages/DashboardFaculty'
import DashboardAdmin from './pages/DashboardAdmin'
import Activities from './pages/Activities'
import Attendance from './pages/Attendance'
import Faculty from './pages/Faculty'
import Portfolio from './pages/Portfolio'
import Analytics from './pages/Analytics'
import Recommendations from './pages/Recommendations'
import Profile from './pages/Profile'
import Help from './pages/Help'
import Chat from './pages/Chat'
import Login from './pages/Login'
import Register from './pages/Register'
import Landing from './pages/Landing'

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-red-500 mb-4">Oops! Something went wrong</h1>
            <p className="text-gray-400 mb-4">We're sorry for the inconvenience. Please try refreshing the page.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-md"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

function App() {
  // Simple auth state for demo; replace with real auth logic
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check localStorage or API for auth status
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      setUser(null) // Ensure user is null if no stored user
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  // Role-based dashboard routing
  const renderDashboard = () => {
    if (!user) return <Navigate to="/login" replace />
    switch (user.role) {
      case 'student':
        return <DashboardStudent user={user} />
      case 'faculty':
        return <DashboardFaculty user={user} />
      case 'admin':
        return <DashboardAdmin user={user} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          {user ? (
            <Layout onLogout={handleLogout}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={renderDashboard()} />
                <Route path="/dashboard/student" element={<DashboardStudent user={user} />} />
                <Route path="/dashboard/faculty" element={<DashboardFaculty user={user} />} />
                <Route path="/dashboard/admin" element={<DashboardAdmin user={user} />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/attendance" element={user?.role === 'faculty' ? <Attendance /> : <Navigate to="/dashboard" />} />
                <Route path="/faculty" element={<Faculty />} />
                <Route path="/portfolio" element={<Portfolio user={user} />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/help" element={<Help />} />
                <Route path="/chat" element={<Chat />} />
              </Routes>
            </Layout>
          ) : (
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/register" element={<Register onRegister={handleLogin} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  )
}

export default App
