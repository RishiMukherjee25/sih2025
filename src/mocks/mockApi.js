const users = [
  { username: 'facultyUser', password: 'password', role: 'faculty' },
  { username: 'studentUser', password: 'password', role: 'student' },
  { username: 'adminUser', password: 'password', role: 'admin' },
]

export async function mockLogin({ username, password }) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))

  const user = users.find(u => u.username === username && u.password === password)
  if (!user) {
    throw new Error('Invalid username or password')
  }

  return {
    token: 'mock-jwt-token',
    user: {
      username: user.username,
      role: user.role,
    },
  }
}

export async function mockRegister({ username, password, role }) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))

  // Check if user already exists
  const existingUser = users.find(u => u.username === username)
  if (existingUser) {
    throw new Error('Username already exists')
  }

  // Create new user
  const newUser = { username, password, role }
  users.push(newUser)

  return {
    token: 'mock-jwt-token',
    user: {
      username: newUser.username,
      role: newUser.role,
    },
  }
}
