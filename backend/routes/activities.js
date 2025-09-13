import express from 'express'
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// Get user's activities
router.get('/', authenticateToken, (req, res) => {
  const db = req.app.locals.db

  try {
    let activities
    if (req.user.role === 'admin') {
      activities = db.prepare('SELECT * FROM activities ORDER BY created_at DESC').all()
    } else {
      activities = db.prepare('SELECT * FROM activities WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id)
    }

    res.json({ activities })
  } catch (error) {
    console.error('Get activities error:', error)
    res.status(500).json({ error: 'Failed to get activities' })
  }
})

// Create activity
router.post('/', authenticateToken, (req, res) => {
  const { title, type, date, description, documents } = req.body
  const db = req.app.locals.db

  try {
    const stmt = db.prepare('INSERT INTO activities (user_id, title, type, date, description, documents) VALUES (?, ?, ?, ?, ?, ?)')
    const result = stmt.run(req.user.id, title, type, date, description, JSON.stringify(documents || []))

    res.status(201).json({
      message: 'Activity created successfully',
      activityId: result.lastInsertRowid
    })
  } catch (error) {
    console.error('Create activity error:', error)
    res.status(500).json({ error: 'Failed to create activity' })
  }
})

// Update activity status (faculty/admin only)
router.put('/:id/status', authenticateToken, authorizeRoles('faculty', 'admin'), (req, res) => {
  const { status, credits } = req.body
  const activityId = req.params.id
  const db = req.app.locals.db

  try {
    const stmt = db.prepare('UPDATE activities SET status = ?, credits = ? WHERE id = ?')
    const result = stmt.run(status, credits || 0, activityId)

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Activity not found' })
    }

    res.json({ message: 'Activity status updated successfully' })
  } catch (error) {
    console.error('Update activity status error:', error)
    res.status(500).json({ error: 'Failed to update activity status' })
  }
})

// Delete activity (admin only)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), (req, res) => {
  const activityId = req.params.id
  const db = req.app.locals.db

  try {
    const stmt = db.prepare('DELETE FROM activities WHERE id = ?')
    const result = stmt.run(activityId)

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Activity not found' })
    }

    res.json({ message: 'Activity deleted successfully' })
  } catch (error) {
    console.error('Delete activity error:', error)
    res.status(500).json({ error: 'Failed to delete activity' })
  }
})

export default router
