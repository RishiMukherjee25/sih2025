import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'

// Typing Animation Component
const TypingAnimation = ({ text, speed = 80, delay = 1000, repeatInterval = 10000 }) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [cycleCount, setCycleCount] = useState(0)
  const [isResetting, setIsResetting] = useState(false)

  // Calculate total animation duration
  const totalDuration = delay + (text.length * speed) + 3000 // 3 extra seconds for display

  // Function to reset and restart the animation
  const resetAnimation = () => {
    if (isResetting) return // Prevent overlapping resets

    setIsResetting(true)
    setDisplayText('')
    setCurrentIndex(0)
    setIsTyping(false)

    // Reset flag and increment cycle after a brief delay
    setTimeout(() => {
      setIsResetting(false)
      setCycleCount(prev => prev + 1)
    }, 200)
  }

  // Initial delay and typing logic
  useEffect(() => {
    if (delay > 0) {
      const delayTimer = setTimeout(() => {
        setIsTyping(true)
      }, delay)
      return () => clearTimeout(delayTimer)
    } else {
      setIsTyping(true)
    }
  }, [delay, cycleCount])

  // Typing character by character
  useEffect(() => {
    if (!isTyping || currentIndex >= text.length) return

    const timer = setTimeout(() => {
      setDisplayText(prev => prev + text[currentIndex])
      setCurrentIndex(prev => prev + 1)
    }, speed)
    return () => clearTimeout(timer)
  }, [currentIndex, text, speed, isTyping])

  // Repeat the animation after completion using setTimeout
  useEffect(() => {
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

const stats = [
  { label: 'Total Activities', value: 11, change: 12, color: 'bg-blue-600' },
  { label: 'Completed', value: 2, change: 8, color: 'bg-green-600' },
  { label: 'Pending', value: 2, change: -5, color: 'bg-yellow-600' },
  { label: 'Portfolio Items', value: 6, change: 15, color: 'bg-pink-600' },
]

const recentActivities = [
  { title: 'ABC', user: 'Debjit', date: '9/5/2025', status: 'pending' },
  { title: 'Testing Site', user: 'Saurav', date: '9/5/2025', status: 'pending' },
  { title: 'BKL', user: 'ankitmondal.reflex', date: '9/5/2025', status: 'completed' },
  { title: 'hbk', user: 'rishimlv2024', date: '9/5/2025', status: 'completed' },
  { title: 'hbk', user: 'rishimlv2024', date: '9/5/2025', status: 'rejected' },
]

const statusColors = {
  pending: 'bg-yellow-400',
  completed: 'bg-green-400',
  rejected: 'bg-red-400',
}

const progressData = [
  { label: 'Attendance', value: 85, color: 'bg-green-500' },
  { label: 'GPA', value: 6.7, max: 10, color: 'bg-blue-500' },
  { label: 'Credits Completed', value: 120, max: 150, color: 'bg-purple-500' },
]

export default function Dashboard() {
  const { t } = useLanguage()
  const { theme } = useTheme()

  return (
    <div>
      <h1 className={`text-3xl font-bold mb-6 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
        <TypingAnimation text={`${t('dashboard.welcome')} rishimlv2024!`} speed={80} delay={1000} />
      </h1>
      <p className={`mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
        {t('dashboard.overview')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map(({ label, value, change, color }) => (
          <motion.div
            key={label}
            className={`p-6 rounded-lg shadow-lg text-white ${color}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-4xl font-bold">{value}</div>
            <div className="text-sm">{label}</div>
            <div
              className={`mt-2 text-xs font-semibold ${
                change >= 0 ? 'text-green-300' : 'text-red-300'
              }`}
            >
              {change >= 0 ? `+${change}%` : `${change}%`}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Academic Progress</h2>
          <div className="space-y-4">
            {progressData.map(({ label, value, max = 100, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm text-gray-300 mb-1">
                  <span>{label}</span>
                  <span>{value}{max !== 100 ? `/${max}` : '%'}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    className={`h-3 rounded-full ${color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(value / max) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Activity Status</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Completed', value: 2, color: '#10B981' },
                  { name: 'Pending', value: 2, color: '#F59E0B' },
                  { name: 'Rejected', value: 1, color: '#EF4444' },
                ]}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {[
                  { name: 'Completed', value: 2, color: '#10B981' },
                  { name: 'Pending', value: 2, color: '#F59E0B' },
                  { name: 'Rejected', value: 1, color: '#EF4444' },
                ].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-4 mt-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-300">Completed</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-300">Pending</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-300">Rejected</span>
            </div>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-white">Recent Activities</h2>
            <Link to="/activities" className="bg-cyan-500 hover:bg-cyan-600 text-white px-3 py-1 rounded-md text-sm">
              + Add Activity
            </Link>
          </div>
          <ul>
            {recentActivities.map(({ title, user, date, status }, idx) => (
              <li
                key={idx}
                className="flex justify-between items-center py-2 border-b border-gray-700"
              >
                <div>
                  <div className="font-semibold">{title}</div>
                  <div className="text-xs text-gray-400">{user}</div>
                  <div className="text-xs text-gray-400">{date}</div>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                    statusColors[status]
                  }`}
                >
                  {status}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
          <div className="flex flex-col space-y-3">
            <Link to="/activities" className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-md text-left">
              + New Activity
            </Link>
            <Link to="/portfolio" className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-md text-left">
              View Portfolio
            </Link>
            <Link to="/faculty" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-left">
              Faculty Panel
            </Link>
          </div>
        </section>

        <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Latest Portfolio</h2>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>
              Smart Student Hub UI/UX Design <span className="text-gray-500">3/15/2024</span>
            </li>
            <li>
              Interactive Dashboard Prototype <span className="text-gray-500">4/1/2024</span>
            </li>
            <li>
              Activity Tracker Module <span className="text-gray-500">4/20/2024</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
