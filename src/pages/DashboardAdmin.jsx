import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'

// Typing Animation Component (reuse from other dashboards)
const TypingAnimation = ({ text, speed = 80, delay = 1000 }) => {
  const [displayText, setDisplayText] = React.useState('')
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [isTyping, setIsTyping] = React.useState(false)
  const [cycleCount, setCycleCount] = React.useState(0)
  const [isResetting, setIsResetting] = React.useState(false)

  const totalDuration = delay + (text.length * speed) + 3000

  const resetAnimation = () => {
    if (isResetting) return
    setIsResetting(true)
    setDisplayText('')
    setCurrentIndex(0)
    setIsTyping(false)
    setTimeout(() => {
      setIsResetting(false)
      setCycleCount(prev => prev + 1)
    }, 200)
  }

  React.useEffect(() => {
    if (delay > 0) {
      const delayTimer = setTimeout(() => {
        setIsTyping(true)
      }, delay)
      return () => clearTimeout(delayTimer)
    } else {
      setIsTyping(true)
    }
  }, [delay, cycleCount])

  React.useEffect(() => {
    if (!isTyping || currentIndex >= text.length) return
    const timer = setTimeout(() => {
      setDisplayText(prev => prev + text[currentIndex])
      setCurrentIndex(prev => prev + 1)
    }, speed)
    return () => clearTimeout(timer)
  }, [currentIndex, text, speed, isTyping])

  React.useEffect(() => {
    const repeatTimer = setTimeout(() => {
      resetAnimation()
    }, totalDuration)
    return () => clearTimeout(repeatTimer)
  }, [cycleCount, totalDuration])

  return (
    <span className="inline-block">
      {displayText}
      {isTyping && currentIndex < text.length && (
        <span className="animate-pulse text-green-400">|</span>
      )}
    </span>
  )
}

const summaryCards = [
  { label: 'Total Students', value: 500, color: 'bg-blue-600' },
  { label: 'Total Faculty', value: 50, color: 'bg-green-600' },
  { label: 'Pending Approvals', value: 12, color: 'bg-yellow-600' },
  { label: 'System Alerts', value: 3, color: 'bg-red-600' },
]

const systemAlerts = [
  { id: 1, message: 'Server maintenance scheduled for 10 PM tonight.' },
  { id: 2, message: 'New policy update requires faculty review.' },
  { id: 3, message: 'Pending approvals backlog increased by 5%.' },
]

export default function DashboardAdmin({ user }) {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const displayName = user?.username || 'Admin'

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} min-h-screen`}>
      <h1 className="text-3xl font-bold mb-4">
        <TypingAnimation text={`Welcome ${displayName}... how are you today?`} />
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {summaryCards.map(({ label, value, color }) => (
          <div key={label} className={`p-4 rounded-lg shadow-lg ${color} text-white`}>
            <div className="text-xl font-semibold">{label}</div>
            <div className="text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
        <h2 className="text-xl font-semibold mb-3">System Alerts</h2>
        <ul>
          {systemAlerts.map(alert => (
            <li key={alert.id} className="border-b border-gray-300 dark:border-gray-700 py-2">
              {alert.message}
            </li>
          ))}
        </ul>
      </section>

      {/* TODO: Add charts and detailed system analytics */}

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mt-8">
        <h2 className="text-xl font-semibold mb-3">User Access Requests</h2>
        {/* Mock data for access requests */}
        <AccessRequests />
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mt-8">
        <h2 className="text-xl font-semibold mb-3">User Management</h2>
        <UserManagement />
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mt-8">
        <h2 className="text-xl font-semibold mb-3">User Profile Viewer</h2>
        <UserProfileViewer />
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mt-8">
        <h2 className="text-xl font-semibold mb-3">System Settings</h2>
        <SystemSettings />
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mt-8">
        <h2 className="text-xl font-semibold mb-3">Activity Logs</h2>
        <ActivityLogs />
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mt-8">
        <h2 className="text-xl font-semibold mb-3">Student Data Upload</h2>
        <StudentDataUpload />
      </section>
    </div>
  )
}

function StudentDataUpload() {
  const [file, setFile] = React.useState(null)
  const [uploadStatus, setUploadStatus] = React.useState('')

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
    setUploadStatus('')
  }

  const handleUpload = () => {
    if (!file) {
      setUploadStatus('Please select a file to upload.')
      return
    }
    // Simulate upload process
    setUploadStatus('Uploading...')
    setTimeout(() => {
      setUploadStatus(`Successfully uploaded ${file.name}`)
      setFile(null)
    }, 1500)
  }

  return (
    <div>
      <input type="file" accept=".csv" onChange={handleFileChange} className="mb-2" />
      <button
        onClick={handleUpload}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Upload Student List
      </button>
      {uploadStatus && <p className="mt-2">{uploadStatus}</p>}
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Upload a CSV file with up to 100 students.</p>
    </div>
  )
}

// Mock components for demonstration

function AccessRequests() {
  const [requests, setRequests] = React.useState([
    { id: 1, username: 'student1', role: 'student', status: 'Pending' },
    { id: 2, username: 'faculty1', role: 'faculty', status: 'Pending' },
  ])

  const handleApprove = (id) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r))
  }

  const handleReject = (id) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r))
  }

  return (
    <div>
      {requests.length === 0 ? (
        <p>No pending access requests.</p>
      ) : (
        <ul>
          {requests.map(req => (
            <li key={req.id} className="flex justify-between items-center border-b py-2">
              <div>
                <strong>{req.username}</strong> ({req.role}) - <em>{req.status}</em>
              </div>
              {req.status === 'Pending' && (
                <div className="space-x-2">
                  <button
                    onClick={() => handleApprove(req.id)}
                    className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(req.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function UserManagement() {
  const [users, setUsers] = React.useState([
    { id: 1, username: 'student1', role: 'student' },
    { id: 2, username: 'faculty1', role: 'faculty' },
    { id: 3, username: 'admin1', role: 'admin' },
  ])
  const [showCreateForm, setShowCreateForm] = React.useState(false)
  const [newUser, setNewUser] = React.useState({ username: '', role: 'student' })

  const handleDelete = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id))
  }

  const handleCreate = () => {
    if (newUser.username.trim()) {
      setUsers(prev => [...prev, { id: Date.now(), ...newUser }])
      setNewUser({ username: '', role: 'student' })
      setShowCreateForm(false)
    }
  }

  return (
    <div>
      <button
        onClick={() => setShowCreateForm(!showCreateForm)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {showCreateForm ? 'Cancel' : 'Create New User'}
      </button>

      {showCreateForm && (
        <div className="mb-4 p-4 border rounded-md">
          <input
            type="text"
            placeholder="Username"
            value={newUser.username}
            onChange={(e) => setNewUser(prev => ({ ...prev, username: e.target.value }))}
            className="mr-2 px-3 py-2 border rounded"
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value }))}
            className="mr-2 px-3 py-2 border rounded"
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Admin</option>
          </select>
          <button
            onClick={handleCreate}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Create
          </button>
        </div>
      )}

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id} className="flex justify-between items-center border-b py-2">
              <div>
                <strong>{user.username}</strong> ({user.role})
              </div>
              <button
                onClick={() => handleDelete(user.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function UserProfileViewer() {
  const [selectedUser, setSelectedUser] = React.useState(null)
  const [users] = React.useState([
    { id: 1, username: 'student1', role: 'student', activities: ['Activity A', 'Activity B'], profile: { email: 'student1@example.com', department: 'CSE' } },
    { id: 2, username: 'faculty1', role: 'faculty', activities: ['Mentored Activity X'], profile: { email: 'faculty1@example.com', department: 'AIML' } },
  ])

  return (
    <div>
      <div className="mb-4">
        <label htmlFor="userSelect" className="block mb-2 font-medium">Select User:</label>
        <select
          id="userSelect"
          value={selectedUser ? selectedUser.id : ''}
          onChange={(e) => {
            const user = users.find(u => u.id === parseInt(e.target.value))
            setSelectedUser(user)
          }}
          className="px-3 py-2 border rounded-md w-full"
        >
          <option value="">-- Select --</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>{user.username} ({user.role})</option>
          ))}
        </select>
      </div>

      {selectedUser && (
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
          <h3 className="text-lg font-semibold mb-2">Profile Details</h3>
          <p><strong>Username:</strong> {selectedUser.username}</p>
          <p><strong>Role:</strong> {selectedUser.role}</p>
          <p><strong>Email:</strong> {selectedUser.profile.email}</p>
          <p><strong>Department:</strong> {selectedUser.profile.department}</p>
          <h4 className="mt-4 font-semibold">Activities:</h4>
          <ul className="list-disc list-inside">
            {selectedUser.activities.map((act, idx) => (
              <li key={idx}>{act}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function SystemSettings() {
  const [maintenanceMode, setMaintenanceMode] = React.useState(false)
  const [maxUsers, setMaxUsers] = React.useState(1000)
  const [notificationEmail, setNotificationEmail] = React.useState('admin@example.com')

  const handleSave = () => {
    alert('Settings saved successfully!')
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={maintenanceMode}
            onChange={(e) => setMaintenanceMode(e.target.checked)}
            className="mr-2"
          />
          Enable Maintenance Mode
        </label>
      </div>

      <div>
        <label className="block mb-2 font-medium">Max Users:</label>
        <input
          type="number"
          value={maxUsers}
          onChange={(e) => setMaxUsers(e.target.value)}
          className="px-3 py-2 border rounded"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Notification Email:</label>
        <input
          type="email"
          value={notificationEmail}
          onChange={(e) => setNotificationEmail(e.target.value)}
          className="px-3 py-2 border rounded w-full"
        />
      </div>

      <button
        onClick={handleSave}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Save Settings
      </button>
    </div>
  )
}

function ActivityLogs() {
  const [logs] = React.useState([
    { id: 1, timestamp: '2025-01-01 10:00:00', action: 'User login', user: 'student1' },
    { id: 2, timestamp: '2025-01-01 10:05:00', action: 'Attendance submitted', user: 'faculty1' },
    { id: 3, timestamp: '2025-01-01 10:10:00', action: 'Profile updated', user: 'admin1' },
  ])

  return (
    <div className="max-h-64 overflow-y-auto">
      {logs.length === 0 ? (
        <p>No activity logs found.</p>
      ) : (
        <ul>
          {logs.map(log => (
            <li key={log.id} className="border-b py-2">
              <strong>{log.timestamp}</strong> - {log.action} by {log.user}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
