import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const approvals = [
  { id: 1, student: 'rishimlv2024', activity: 'Science Fair', date: '2025-09-01', status: 'Pending', description: 'Participated in inter-school science fair and won 2nd place.', documents: ['certificate.pdf', 'photo.jpg'] },
  { id: 2, student: 'Saurav', activity: 'Math Olympiad', date: '2025-08-25', status: 'Approved', description: 'Qualified for regional math olympiad.', documents: ['scorecard.pdf'] },
  { id: 3, student: 'Debjit', activity: 'Art Competition', date: '2025-08-20', status: 'Rejected', description: 'School art competition participant.', documents: ['artwork.jpg'] },
  { id: 4, student: 'Ankit', activity: 'Debate Club', date: '2025-08-15', status: 'Pending', description: 'Active member of school debate club.', documents: ['certificate.pdf'] },
  { id: 5, student: 'Priya', activity: 'Volunteering', date: '2025-08-10', status: 'Approved', description: 'Community service at local shelter.', documents: ['letter.pdf', 'photo.jpg'] },
]

const statusColors = {
  Pending: 'bg-yellow-400',
  Approved: 'bg-green-400',
  Rejected: 'bg-red-400',
}

const chartData = [
  { name: 'Approved', value: 2, color: '#10B981' },
  { name: 'Pending', value: 2, color: '#F59E0B' },
  { name: 'Rejected', value: 1, color: '#EF4444' },
]

export default function Faculty() {
  const [selectedApproval, setSelectedApproval] = useState(null)
  const [expandedRow, setExpandedRow] = useState(null)
  const [selectedItems, setSelectedItems] = useState([])

  const handleAction = (id, action) => {
    // Handle approve, reject, or request revision
    // In a real app, this would make an API call
    alert(`Action: ${action} for submission ID: ${id}`)
    // Update the local state to reflect the change
    // For demo purposes, we'll just show an alert
  }

  const toggleRowExpansion = (id) => {
    setExpandedRow(expandedRow === id ? null : id)
  }

  const handleSelectItem = (id) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const handleBulkAction = (action) => {
    selectedItems.forEach(id => handleAction(id, action))
    setSelectedItems([])
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Faculty Approval Panel</h1>
      <p className="mb-8 text-gray-400">Review and manage student activity approvals.</p>

      {/* Statistics Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 rounded-lg p-6 shadow-lg"
        >
          <h2 className="text-xl font-semibold text-white mb-4">Approval Statistics</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Bar dataKey="value" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-lg p-6 shadow-lg"
        >
          <h2 className="text-xl font-semibold text-white mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">2</div>
              <div className="text-sm text-gray-400">Approved</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">2</div>
              <div className="text-sm text-gray-400">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">1</div>
              <div className="text-sm text-gray-400">Rejected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">5</div>
              <div className="text-sm text-gray-400">Total</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bulk Actions */}
      {selectedItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 bg-cyan-600 rounded-lg flex items-center justify-between"
        >
          <span className="text-white">{selectedItems.length} items selected</span>
          <div className="space-x-2">
            <button
              onClick={() => handleBulkAction('approve')}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white text-sm"
            >
              Bulk Approve
            </button>
            <button
              onClick={() => handleBulkAction('reject')}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white text-sm"
            >
              Bulk Reject
            </button>
          </div>
        </motion.div>
      )}

      {/* Approvals Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gray-800 rounded-lg shadow-lg overflow-hidden"
      >
        <table className="min-w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="py-3 px-6 text-left">
                <input
                  type="checkbox"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedItems(approvals.map(a => a.id))
                    } else {
                      setSelectedItems([])
                    }
                  }}
                  className="rounded"
                />
              </th>
              <th className="py-3 px-6 text-left">Student</th>
              <th className="py-3 px-6 text-left">Activity</th>
              <th className="py-3 px-6 text-left">Date</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {approvals.map(({ id, student, activity, date, status, description, documents }) => (
              <React.Fragment key={id}>
                <motion.tr
                  className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer"
                  onClick={() => toggleRowExpansion(id)}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <td className="py-3 px-6">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(id)}
                      onChange={() => handleSelectItem(id)}
                      className="rounded"
                    />
                  </td>
                  <td className="py-3 px-6">{student}</td>
                  <td className="py-3 px-6">{activity}</td>
                  <td className="py-3 px-6">{date}</td>
                  <td className="py-3 px-6">
                    <motion.span
                      className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                        statusColors[status]
                      }`}
                      animate={status === 'Pending' ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {status}
                    </motion.span>
                  </td>
                  <td className="py-3 px-6">
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleAction(id, 'approve') }}
                        className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm"
                      >
                        Approve
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleAction(id, 'reject') }}
                        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
                      >
                        Reject
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); setSelectedApproval({ id, student, activity, description, documents }) }}
                        className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm"
                      >
                        Review
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
                <AnimatePresence>
                  {expandedRow === id && (
                    <motion.tr
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <td colSpan="6" className="bg-gray-750 p-4">
                        <div className="text-sm text-gray-300">
                          <p><strong>Description:</strong> {description}</p>
                          <p className="mt-2"><strong>Documents:</strong> {documents.join(', ')}</p>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Review Modal */}
      <AnimatePresence>
        {selectedApproval && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedApproval(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-800 rounded-lg p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-semibold text-white mb-4">Review Submission</h3>
              <div className="space-y-3">
                <p><strong>Student:</strong> {selectedApproval.student}</p>
                <p><strong>Activity:</strong> {selectedApproval.activity}</p>
                <p><strong>Description:</strong> {selectedApproval.description}</p>
                <p><strong>Documents:</strong> {selectedApproval.documents.join(', ')}</p>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => { handleAction(selectedApproval.id, 'approve'); setSelectedApproval(null) }}
                  className="flex-1 bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white"
                >
                  Approve
                </button>
                <button
                  onClick={() => { handleAction(selectedApproval.id, 'reject'); setSelectedApproval(null) }}
                  className="flex-1 bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white"
                >
                  Reject
                </button>
                <button
                  onClick={() => setSelectedApproval(null)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
