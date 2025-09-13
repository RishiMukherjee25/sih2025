const API_BASE_URL = 'http://localhost:5000/api'

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const token = localStorage.getItem('token')

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`)
      }

      return data
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Auth endpoints
  async login(credentials) {
    // Use mock login for development/testing
    if (process.env.NODE_ENV === 'development') {
      const { mockLogin } = await import('../mocks/mockApi.js')
      return await mockLogin(credentials)
    }
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    })
    return response
  }

  async register(userData) {
    // Use mock register for development/testing
    if (process.env.NODE_ENV === 'development') {
      const { mockRegister } = await import('../mocks/mockApi.js')
      return await mockRegister(userData)
    }
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
    return response
  }

  // User endpoints
  async getProfile() {
    return await this.request('/users/profile')
  }

  async updateProfile(profileData) {
    return await this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    })
  }

  // Activity endpoints
  async getActivities() {
    return await this.request('/activities')
  }

  async createActivity(activityData) {
    return await this.request('/activities', {
      method: 'POST',
      body: JSON.stringify(activityData),
    })
  }

  async updateActivityStatus(activityId, statusData) {
    return await this.request(`/activities/${activityId}/status`, {
      method: 'PUT',
      body: JSON.stringify(statusData),
    })
  }

  // Analytics endpoints
  async getAnalytics() {
    return await this.request('/analytics')
  }
}

export default new ApiService()
