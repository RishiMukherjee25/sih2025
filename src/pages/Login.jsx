import React, { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'
import api from '../api/api'

export default function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'student'
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const validateForm = () => {
    const newErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setErrors({})

    try {
      // For testing faculty dashboard, override role to 'faculty' if username includes 'faculty'
      if (formData.username.toLowerCase().includes('faculty')) {
        formData.role = 'faculty'
      }
      const response = await api.login(formData)
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))
      onLogin(response.user)
      navigate(`/dashboard/${response.user.role}`)
    } catch (error) {
      setErrors({ general: error.message || 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md text-white"
      >
        <h2 className="text-2xl font-bold mb-6 text-cyan-400">Login</h2>

        {errors.general && <div className="mb-4 text-red-500 text-center">{errors.general}</div>}

        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
            Username
          </label>
          <input
            id="username"
            type="text"
            name="username"
            className={`w-full rounded-md bg-gray-700 border p-3 text-white focus:outline-none focus:ring-2 transition-colors ${
              errors.username ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-400'
            }`}
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Enter your username"
            autoComplete="username"
          />
          {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            className={`w-full rounded-md bg-gray-700 border p-3 text-white focus:outline-none focus:ring-2 transition-colors ${
              errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-400'
            }`}
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
          {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
        </div>

        <div className="mb-6">
          <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-2">
            Role
          </label>
          <select
            id="role"
            name="role"
            className="w-full rounded-md bg-gray-700 border border-gray-600 p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
            value={formData.role}
            onChange={handleInputChange}
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed py-3 rounded-md font-semibold transition-colors flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="spinner w-4 h-4 mr-2"></div>
              Signing In...
            </>
          ) : (
            'Sign In'
          )}
        </button>
        <p className="mt-4 text-center text-gray-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-cyan-400 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}
