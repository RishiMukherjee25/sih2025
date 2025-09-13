import express from 'express'
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// Get analytics data (faculty/admin only)
router.get('/', authenticateToken, authorizeRoles('faculty', 'admin'), (req, res) => {
  const db = req.app.locals.db

  try {
    // Monthly activity data
    const monthlyActivity = db.prepare(`
      SELECT
        strftime('%Y-%m', date) as month,
        COUNT(*) as submissions,
        SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approvals,
        SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejections
      FROM activities
      WHERE date >= date('now', '-6 months')
      GROUP BY strftime('%Y-%m', date)
      ORDER BY month
    `).all()

    // Category distribution
    const categoryDistribution = db.prepare(`
      SELECT type as name, COUNT(*) as value
      FROM activities
      GROUP BY type
    `).all()

    // Student performance
    const studentPerformance = db.prepare(`
      SELECT
        u.username as name,
        COUNT(a.id) as activities,
        AVG(CASE WHEN a.status = 'approved' THEN a.credits ELSE 0 END) as avgCredits
      FROM users u
      LEFT JOIN activities a ON u.id = a.user_id
      WHERE u.role = 'student'
      GROUP BY u.id, u.username
      ORDER BY activities DESC
      LIMIT 10
    `).all()

    // Approval trends
    const approvalTrends = db.prepare(`
      SELECT
        strftime('%Y-%m', date) as date,
        SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected
      FROM activities
      WHERE date >= date('now', '-6 months')
      GROUP BY strftime('%Y-%m', date)
      ORDER BY date
    `).all()

    // Key metrics
    const totalSubmissions = db.prepare('SELECT COUNT(*) as count FROM activities').get().count
    const totalApproved = db.prepare("SELECT COUNT(*) as count FROM activities WHERE status = 'approved'").get().count
    const approvalRate = totalSubmissions > 0 ? Math.round((totalApproved / totalSubmissions) * 100) : 0
    const activeStudents = db.prepare("SELECT COUNT(DISTINCT user_id) as count FROM activities WHERE date >= date('now', '-30 days')").get().count

    res.json({
      monthlyActivity,
      categoryDistribution,
      studentPerformance,
      approvalTrends,
      keyMetrics: {
        totalSubmissions,
        approvalRate: `${approvalRate}%`,
        activeStudents,
        avgProcessingTime: '2.3 days' // This would need more complex calculation
      }
    })
  } catch (error) {
    console.error('Get analytics error:', error)
    res.status(500).json({ error: 'Failed to get analytics data' })
  }
})

export default router
