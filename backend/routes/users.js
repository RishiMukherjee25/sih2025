import express from 'express'
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// Get user profile
router.get('/profile', authenticateToken, (req, res) => {
  const db = req.app.locals.db

  try {
    const user = db.prepare('SELECT id, username, role, name, email, created_at FROM users WHERE id = ?').get(req.user.id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({ user })
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({ error: 'Failed to get profile' })
  }
})

// Update user profile
router.put('/profile', authenticateToken, (req, res) => {
  const { name, email } = req.body
  const db = req.app.locals.db

  try {
    const stmt = db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?')
    stmt.run(name, email, req.user.id)

    res.json({ message: 'Profile updated successfully' })
  } catch (error) {
    console.error('Update profile error:', error)
    res.status(500).json({ error: 'Failed to update profile' })
  }
})

// Get all users (admin only)
router.get('/', authenticateToken, authorizeRoles('admin'), (req, res) => {
  const db = req.app.locals.db

  try {
    const users = db.prepare('SELECT id, username, role, name, email, created_at FROM users').all()
    res.json({ users })
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({ error: 'Failed to get users' })
  }
})

export default router
