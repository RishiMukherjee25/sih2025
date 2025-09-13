import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'
import NotificationSystem from './NotificationSystem'

export default function Layout({ children, onLogout }) {
  const { t, currentLanguage, changeLanguage, availableLanguages } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false)

  const currentLanguageObj = availableLanguages.find(lang => lang.code === currentLanguage) || availableLanguages[0]

  // Get user role from localStorage
  const storedUser = localStorage.getItem('user')
  const user = storedUser ? JSON.parse(storedUser) : null
  const userRole = user?.role

  // Define dashboard items based on role
  const dashboardItems = []
  if (userRole === 'student') {
    dashboardItems.push({ name: t('dashboardStudent'), path: '/dashboard/student', icon: '🎓' })
  } else if (userRole === 'faculty') {
    dashboardItems.push({ name: t('dashboardFaculty'), path: '/dashboard/faculty', icon: '👨‍🏫' })
  } else if (userRole === 'admin') {
    dashboardItems.push({ name: t('dashboardAdmin'), path: '/dashboard/admin', icon: '🛠️' })
  }

  // Role-specific navigation items
  const roleSpecificItems = []
  if (userRole === 'faculty') {
    roleSpecificItems.push({ name: t('faculty'), path: '/faculty', icon: '👨‍🏫' })
  }

  // Common navigation items for all users
  const commonItems = [
    {
      name: userRole === 'faculty' ? 'Attendance' : t('activities'),
      path: userRole === 'faculty' ? '/attendance' : '/activities',
      icon: '📝'
    },
    {
      name: userRole === 'faculty' ? 'Insight' : t('portfolio'),
      path: '/portfolio',
      icon: '📄'
    },
    ...(userRole === 'student'
      ? [{ name: 'Smart Recommendations', path: '/recommendations', icon: '💡' }]
      : [{ name: 'Analytics', path: '/analytics', icon: '📈' }]),
    { name: t('chat'), path: '/chat', icon: '💬' },
  ]

  const navItems = [...dashboardItems, ...roleSpecificItems, ...commonItems]

  const handleProfileClick = (action) => {
    setIsProfileDropdownOpen(false)
    if (action === 'profile' || action === 'settings') {
      navigate('/profile')
    } else if (action === 'help') {
      navigate('/help')
    } else if (action === 'logout') {
      onLogout()
    }
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} flex flex-col transition-colors duration-300`}>
      <header className={`${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} shadow-lg border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>Smart Student Hub</div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? `${theme === 'dark' ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-white'} shadow-md`
                        : `${theme === 'dark' ? 'text-cyan-300 hover:bg-cyan-700 hover:text-white' : 'text-cyan-600 hover:bg-cyan-100 hover:text-cyan-800'}`
                    }`
                  }
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-md transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'text-yellow-400 hover:bg-gray-700'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>

              {/* Language Selection */}
              <div className="relative">
                <button
                  onClick={() => {
                    setIsLanguageDropdownOpen(!isLanguageDropdownOpen)
                    setIsProfileDropdownOpen(false)
                  }}
                  className={`flex items-center space-x-1 p-2 rounded-md transition-colors duration-200 ${
                    theme === 'dark'
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span className="text-lg">{currentLanguageObj.flag}</span>
                  <span className="text-sm hidden sm:block">{currentLanguageObj.code.toUpperCase()}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isLanguageDropdownOpen && (
                  <div className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg z-50 ${
                    theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                  }`}>
                    <div className="py-1">
                      {availableLanguages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            changeLanguage(lang.code)
                            setIsLanguageDropdownOpen(false)
                          }}
                          className={`flex items-center w-full px-4 py-2 text-sm transition-colors duration-200 ${
                            theme === 'dark'
                              ? 'text-gray-300 hover:bg-gray-700'
                              : 'text-gray-700 hover:bg-gray-100'
                          } ${currentLanguage === lang.code ? (theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200') : ''}`}
                        >
                          <span className="mr-3">{lang.flag}</span>
                          <span>{lang.name}</span>
                          {currentLanguage === lang.code && (
                            <span className="ml-auto text-cyan-400">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setIsProfileDropdownOpen(!isProfileDropdownOpen)
                    setIsLanguageDropdownOpen(false)
                  }}
                  className={`flex items-center space-x-2 p-2 rounded-full transition-colors duration-200 ${
                    theme === 'dark'
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    theme === 'dark' ? 'bg-cyan-600' : 'bg-cyan-500'
                  }`}>
                    <span className="text-white text-sm font-medium">R</span>
                  </div>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isProfileDropdownOpen && (
                  <div className={`absolute right-0 mt-2 w-56 rounded-md shadow-lg z-50 ${
                    theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                  }`}>
                    <div className="py-1">
                      <div className={`px-4 py-3 border-b ${
                        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
                      }`}>
                        <p className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          rishimlv2024
                        </p>
                        <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                          rishimlv@example.com
                        </p>
                      </div>
                      <button
                        onClick={() => handleProfileClick('profile')}
                        className={`flex items-center w-full px-4 py-2 text-sm transition-colors duration-200 ${
                          theme === 'dark'
                            ? 'text-gray-300 hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span className="mr-3">👤</span>
                        {t('header.profile')}
                      </button>
                      <button
                        onClick={() => handleProfileClick('settings')}
                        className={`flex items-center w-full px-4 py-2 text-sm transition-colors duration-200 ${
                          theme === 'dark'
                            ? 'text-gray-300 hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span className="mr-3">⚙️</span>
                        {t('header.accountSettings')}
                      </button>
                      <button
                        onClick={() => handleProfileClick('help')}
                        className={`flex items-center w-full px-4 py-2 text-sm transition-colors duration-200 ${
                          theme === 'dark'
                            ? 'text-gray-300 hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span className="mr-3">❓</span>
                        {t('header.help')}
                      </button>
                      <div className={`border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                        <button
                          onClick={() => handleProfileClick('logout')}
                          className={`flex items-center w-full px-4 py-2 text-sm transition-colors duration-200 ${
                            theme === 'dark'
                              ? 'text-gray-300 hover:bg-gray-700'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <span className="mr-3">🚪</span>
                          {t('header.logout')}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={onLogout}
                className={`hidden md:block px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'bg-cyan-500 hover:bg-cyan-600 text-white'
                    : 'bg-cyan-500 hover:bg-cyan-600 text-white'
                }`}
              >
                {t('header.logout')}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden p-2 rounded-md transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                } focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500`}
              >
                <span className="sr-only">Open main menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className={`md:hidden border-t ${theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? `${theme === 'dark' ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-white'}`
                        : `${theme === 'dark' ? 'text-cyan-300 hover:bg-cyan-700 hover:text-white' : 'text-cyan-600 hover:bg-cyan-100 hover:text-cyan-800'}`
                    }`
                  }
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  onLogout()
                  setIsMobileMenuOpen(false)
                }}
                className={`flex items-center w-full px-3 py-2 text-left rounded-md transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'text-cyan-300 hover:bg-cyan-700 hover:text-white'
                    : 'text-cyan-600 hover:bg-cyan-100 hover:text-cyan-800'
                }`}
              >
                <span className="mr-3">🚪</span>
                {t('header.logout')}
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>

      <footer className={`${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t`}>
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <div className={`text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            &copy; 2025 Smart Student Hub. All rights reserved.
          </div>
        </div>
      </footer>

      <NotificationSystem />
    </div>
  )
}
