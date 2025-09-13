import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'

// Typing Animation Component (reuse from student dashboard)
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

const summaryStats = [
  { label: 'Pending Approvals', value: 5, color: 'bg-yellow-500' },
  { label: 'Attendance Sessions', value: 20, color: 'bg-green-500' },
  { label: 'Students Supervised', value: 50, color: 'bg-blue-500' },
]

// Generate 100 students with departments CSE, AIML, CSDS, CSCS and years 1-4
const generateStudents = () => {
  const departments = ['CSE', 'AIML', 'CSDS', 'CSCS']
  const years = ['1st', '2nd', '3rd', '4th']
  const firstNames = ['Aarav', 'Vihaan', 'Vivaan', 'Ananya', 'Diya', 'Saanvi', 'Pari', 'Anika', 'Navya', 'Aadhya', 'Aryan', 'Aditya', 'Kabir', 'Arjun', 'Reyansh', 'Sai', 'Arnav', 'Ayaan', 'Ishaan', 'Kian', 'Shaurya', 'Atharv', 'Pranav', 'Advik', 'Veer', 'Rudra', 'Dev', 'Rishi', 'Yash', 'Om', 'Kartik', 'Nikhil', 'Rahul', 'Rohan', 'Siddharth', 'Tanmay', 'Utkarsh', 'Varun', 'Yuvraj', 'Zara', 'Aisha', 'Fatima', 'Hina', 'Kavya', 'Laila', 'Meera', 'Nadia', 'Priya', 'Riya', 'Simran', 'Rahul', 'Rohit', 'Amit', 'Suresh', 'Rajesh', 'Vijay', 'Sunil', 'Manoj', 'Raj', 'Kumar', 'Sanjay', 'Vikram', 'Arun', 'Ashok', 'Balaji', 'Chandan', 'Deepak', 'Gaurav', 'Harish', 'Inder', 'Jatin', 'Karan', 'Lalit', 'Mohan', 'Naveen', 'Pankaj', 'Qamar', 'Rakesh', 'Sachin', 'Tarun', 'Umesh', 'Vinod', 'Wasim', 'Yogesh', 'Zahir', 'Akash', 'Bharat', 'Chetan', 'Dinesh', 'Eshan', 'Farhan', 'Ganesh', 'Hari', 'Ishan', 'Jay', 'Kunal', 'Lokesh', 'Madhav', 'Nitin', 'Omar', 'Prakash', 'Ravi', 'Shyam']
  const lastNames = ['Sharma', 'Verma', 'Gupta', 'Singh', 'Kumar', 'Patel', 'Yadav', 'Jain', 'Agarwal', 'Mishra', 'Chauhan', 'Pandey', 'Tiwari', 'Rao', 'Nair', 'Iyer', 'Menon', 'Pillai', 'Reddy', 'Naidu', 'Joshi', 'Desai', 'Shah', 'Mehta', 'Kapoor', 'Khanna', 'Arora', 'Bhatia', 'Saxena', 'Chopra']

  const students = []
  for (let i = 1; i <= 100; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const department = departments[Math.floor(Math.random() * departments.length)]
    const year = years[Math.floor(Math.random() * years.length)]
    const cgpa = (6.0 + Math.random() * 4.0).toFixed(1) // 6.0 to 10.0
    const attendance = Math.floor(70 + Math.random() * 31) + '%' // 70% to 100%

    students.push({
      id: i,
      name: `${firstName} ${lastName}`,
      cgpa: parseFloat(cgpa),
      attendance,
      department,
      year
    })
  }
  return students
}

const students = generateStudents()

const activitiesMentored = [
  { id: 1, title: 'AI Workshop', status: 'Approved' },
  { id: 2, title: 'Data Science Competition', status: 'Pending' },
  { id: 3, title: 'Hackathon 2024', status: 'Approved' },
]

// Mock class routine data - This week's schedule (Monday to Friday)
const classRoutines = [
  // Monday
  { date: '2024-10-07', time: '09:00', subject: 'CO', room: '7005', department: 'CSE' },
  { date: '2024-10-07', time: '11:00', subject: 'DSA', room: '7010', department: 'CSE' },
  // Tuesday
  { date: '2024-10-08', time: '10:00', subject: 'IDS', room: '7008', department: 'AIML' },
  { date: '2024-10-08', time: '14:00', subject: 'AI WORKSHOP', room: '7012', department: 'AIML' },
  // Wednesday
  { date: '2024-10-09', time: '09:30', subject: 'CO', room: '7005', department: 'CSE' },
  { date: '2024-10-09', time: '13:00', subject: 'DSA', room: '7015', department: 'CSE' },
  // Thursday
  { date: '2024-10-10', time: '11:00', subject: 'CSDS LAB', room: '7009', department: 'CSDS' },
  { date: '2024-10-10', time: '15:00', subject: 'DATA SCIENCE', room: '7013', department: 'CSDS' },
  // Friday
  { date: '2024-10-11', time: '10:30', subject: 'CO', room: '7005', department: 'CSE' },
  { date: '2024-10-11', time: '14:30', subject: 'DSA', room: '7010', department: 'CSE' },
]

export default function DashboardFaculty({ user }) {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const displayName = user?.username || 'Faculty'

  const [selectedStudent, setSelectedStudent] = useState(null)
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [selectedYear, setSelectedYear] = useState('All')
  const [selectedClass, setSelectedClass] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0])
  const [attendanceRecords, setAttendanceRecords] = useState(() => {
    const saved = localStorage.getItem('attendanceRecords')
    return saved ? JSON.parse(saved) : {}
  })
  const [currentAttendance, setCurrentAttendance] = useState({})

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0]

  // Filter classes for today
  const todayClasses = classRoutines.filter(c => c.date === today)

  // Filter classes for this week (today + next 7 days)
  const weekClasses = classRoutines.filter(c => {
    const classDate = new Date(c.date)
    const todayDate = new Date()
    const diffTime = classDate - todayDate
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays >= 0 && diffDays <= 7
  })

  // Filter students based on search, department and year
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase())
    const departmentMatch = selectedDepartment === 'All' || student.department === selectedDepartment
    const yearMatch = selectedYear === 'All' || student.year === selectedYear
    return matchesSearch && departmentMatch && yearMatch
  })

  // Save attendance records to localStorage
  React.useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords))
  }, [attendanceRecords])

  // Handle attendance submission
  const handleAttendanceSubmit = () => {
    const presentStudents = Object.keys(currentAttendance).filter(id => currentAttendance[id])
    setAttendanceRecords(prev => ({
      ...prev,
      [attendanceDate]: {
        present: presentStudents,
        total: filteredStudents.length,
        department: selectedDepartment,
        date: attendanceDate
      }
    }))
    setCurrentAttendance({})
    alert(`Attendance submitted for ${attendanceDate}. ${presentStudents.length} out of ${filteredStudents.length} students present.`)
  }

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} min-h-screen`}>
      <h1 className="text-3xl font-bold mb-4">
        <TypingAnimation text={`Welcome ${displayName}... how are you today?`} />
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {summaryStats.map(({ label, value, color }) => (
          <div key={label} className={`p-4 rounded-lg shadow-lg ${color} text-white`}>
            <div className="text-xl font-semibold">{label}</div>
            <div className="text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold mb-3">Student List</h2>
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-4"
          />
          <div className="flex flex-wrap gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">Department</label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="All">All</option>
                <option value="CSE">CSE</option>
                <option value="AIML">AIML</option>
                <option value="CSDS">CSDS</option>
                <option value="CSCS">CSCS</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="All">All</option>
                <option value="1st">1st Year</option>
                <option value="2nd">2nd Year</option>
                <option value="3rd">3rd Year</option>
                <option value="4th">4th Year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Attendance Date</label>
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="max-h-64 overflow-y-auto">
            <ul>
              {filteredStudents.map(student => (
                <motion.li
                  key={student.id}
                  className="p-3 border-b border-gray-300 dark:border-gray-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 dark:hover:from-cyan-900/20 dark:hover:to-blue-900/20 transition-all duration-200 rounded-md mb-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={currentAttendance[student.id] || false}
                        onChange={(e) => setCurrentAttendance(prev => ({ ...prev, [student.id]: e.target.checked }))}
                        className="mr-2"
                      />
                      <span className="font-medium cursor-pointer" onClick={() => setSelectedStudent(student)}>{student.name}</span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {student.department} - {student.year}
                    </div>
                  </div>
                </motion.li>
              ))}
          </ul>
        </div>
        <div className="mt-4">
          <button
            onClick={handleAttendanceSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            Submit Attendance
          </button>
        </div>
      </section>

        <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold mb-3">Student Details</h2>
          {selectedStudent ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {selectedStudent.name.charAt(0)}
                </div>
                <div>
                  <p className="text-lg font-semibold">{selectedStudent.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{selectedStudent.department} - {selectedStudent.year}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-lg">
                  <p className="text-sm font-medium text-green-800 dark:text-green-200">CGPA</p>
                  <p className="text-2xl font-bold text-green-900 dark:text-green-100">{selectedStudent.cgpa}</p>
                </div>
                <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-lg">
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Attendance</p>
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{selectedStudent.attendance}</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">👤</div>
              <p className="text-gray-500 dark:text-gray-400">Select a student to view details</p>
            </div>
          )}
        </section>
      </div>



      <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg mb-8">
        <h2 className="text-2xl font-semibold mb-4 flex items-center">
          <span className="mr-2">📅</span>
          Class Schedule
        </h2>
        <p className="mb-6 text-gray-600 dark:text-gray-400">Today's Date: {new Date().toDateString()}</p>

        <div className="mb-8">
          <h3 className="text-xl font-medium mb-4 flex items-center">
            <span className="mr-2">🌅</span>
            Today's Classes
          </h3>
          {todayClasses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayClasses.map((cls, index) => (
                <motion.div
                  key={index}
                  className="cursor-pointer bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-blue-500"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedClass(cls)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">📚</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      cls.department === 'CSE' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      cls.department === 'AIML' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                      cls.department === 'CSDS' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}>
                      {cls.department}
                    </span>
                  </div>
                  <h4 className="font-semibold text-lg mb-1">{cls.subject}</h4>
                  <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center">
                      <span className="mr-2">⏰</span>
                      {cls.time}
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">🏫</span>
                      Room {cls.room}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">😴</div>
              <p className="text-gray-500 dark:text-gray-400">No classes scheduled for today. Enjoy your day!</p>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-xl font-medium mb-4 flex items-center">
            <span className="mr-2">📊</span>
            This Week's Classes
          </h3>
          {weekClasses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {weekClasses.map((cls, index) => (
                <motion.div
                  key={index}
                  className="cursor-pointer bg-gradient-to-r from-cyan-50 to-teal-100 dark:from-cyan-900/20 dark:to-teal-900/20 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-cyan-500"
                  whileHover={{ scale: 1.02 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedClass(cls)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-lg">{cls.subject}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{new Date(cls.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      cls.department === 'CSE' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      cls.department === 'AIML' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                      cls.department === 'CSDS' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}>
                      {cls.department}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <span className="mr-2">⏰</span>
                      {cls.time}
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <span className="mr-2">🏫</span>
                      Room {cls.room}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📭</div>
              <p className="text-gray-500 dark:text-gray-400">No classes scheduled for this week.</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-3">Class Details</h2>
        {selectedClass ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                📚
              </div>
              <div>
                <p className="text-lg font-semibold">{selectedClass.subject}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{selectedClass.department} - {new Date(selectedClass.date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-lg">
                <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Time</p>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{selectedClass.time}</p>
              </div>
              <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-lg">
                <p className="text-sm font-medium text-green-800 dark:text-green-200">Room</p>
                <p className="text-2xl font-bold text-green-900 dark:text-green-100">{selectedClass.room}</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📅</div>
            <p className="text-gray-500 dark:text-gray-400">Select a class to view details</p>
          </div>
        )}
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-3">Attendance History</h2>
        {Object.keys(attendanceRecords).length > 0 ? (
          <div className="space-y-2">
            {Object.entries(attendanceRecords).sort(([a], [b]) => new Date(b) - new Date(a)).map(([date, record]) => (
              <div key={date} className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
                <span>{new Date(date).toLocaleDateString()}</span>
                <span>Present: {record.present.length}/{record.total}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No attendance records yet.</p>
        )}
      </section>

      {/* TODO: Add charts for approval rates, review times, and other analytics */}
    </div>
  )
}
