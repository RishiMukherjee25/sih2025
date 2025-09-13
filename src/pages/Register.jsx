import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/api'

export default function Register({ onRegister }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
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

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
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
      const { confirmPassword, ...registerData } = formData
      const response = await api.register(registerData)
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))
      onRegister(response.user)
      navigate(`/dashboard/${response.user.role}`)
    } catch (error) {
      setErrors({ general: error.message || 'Registration failed. Please try again.' })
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
        <h2 className="text-2xl font-bold mb-6 text-cyan-400">Register</h2>

        {errors.general && <div className="mb-4 text-red-500 text-center">{errors.general}</div>}

        <div className="mb-4">
          <label htmlFor="reg-username" className="block text-sm font-medium text-gray-300 mb-2">
            Username
          </label>
          <input
            id="reg-username"
            type="text"
            name="username"
            className={`w-full rounded-md bg-gray-700 border p-3 text-white focus:outline-none focus:ring-2 transition-colors ${
              errors.username ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-400'
            }`}
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Choose a username"
            autoComplete="username"
          />
          {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="reg-password" className="block text-sm font-medium text-gray-300 mb-2">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            name="password"
            className={`w-full rounded-md bg-gray-700 border p-3 text-white focus:outline-none focus:ring-2 transition-colors ${
              errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-400'
            }`}
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Create a password"
            autoComplete="new-password"
          />
          {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="reg-confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
            Confirm Password
          </label>
          <input
            id="reg-confirmPassword"
            type="password"
            name="confirmPassword"
            className={`w-full rounded-md bg-gray-700 border p-3 text-white focus:outline-none focus:ring-2 transition-colors ${
              errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-400'
            }`}
            value={formData.confirmPassword}
            onChange={handleInputChange}
            placeholder="Confirm your password"
            autoComplete="new-password"
          />
          {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>}
        </div>

        <div className="mb-6">
          <label htmlFor="reg-role" className="block text-sm font-medium text-gray-300 mb-2">
            Role
          </label>
          <select
            id="reg-role"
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
              Creating Account...
            </>
          ) : (
            'Register'
          )}
        </button>
        <p className="mt-4 text-center text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-cyan-400 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}
