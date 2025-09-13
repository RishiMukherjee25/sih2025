import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Attendance() {
  const [attendanceRecords, setAttendanceRecords] = useState({})
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    const saved = localStorage.getItem('attendanceRecords')
    if (saved) {
      setAttendanceRecords(JSON.parse(saved))
    }
  }, [])

  const recordsForDate = attendanceRecords[selectedDate] || { present: [], total: 0 }

  const attendancePercentage = recordsForDate.total > 0 ? ((recordsForDate.present.length / recordsForDate.total) * 100).toFixed(1) : 0

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Attendance Management</h1>
      <p className="mb-8 text-gray-400">View and manage student attendance records.</p>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select Date</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Total Students</h3>
          <p className="text-2xl font-bold text-blue-500">{recordsForDate.total}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Present</h3>
          <p className="text-2xl font-bold text-green-500">{recordsForDate.present.length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Attendance Rate</h3>
          <p className="text-2xl font-bold text-purple-500">{attendancePercentage}%</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Attendance History</h2>
        {Object.keys(attendanceRecords).length > 0 ? (
          <div className="space-y-2">
            {Object.entries(attendanceRecords).sort(([a], [b]) => new Date(b) - new Date(a)).map(([date, record]) => (
              <motion.div
                key={date}
                className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="font-medium">{new Date(date).toLocaleDateString()}</span>
                <span>Present: {record.present.length}/{record.total} ({record.total > 0 ? ((record.present.length / record.total) * 100).toFixed(1) : 0}%)</span>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No attendance records found.</p>
        )}
      </div>
    </div>
  )
}
