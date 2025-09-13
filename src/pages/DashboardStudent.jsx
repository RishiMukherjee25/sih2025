import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'

// Typing Animation Component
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

const generateUserStats = (username, t) => {
  const seed = username ? username.split('').reduce((a, b) => a + b.charCodeAt(0), 0) : Date.now()
  const random = (seed) => {
    const x = Math.sin(seed) * 10000
    return x - Math.floor(x)
  }

  const attendance = Math.floor(65 + random(seed) * 21) // 65-85
  const credits = Math.floor(20 + random(seed + 1) * 81) // 20-100
  const gpa = (6.0 + random(seed + 2) * 2.4).toFixed(1) // 6.0-8.4

  return [
    { label: t('dashboardStudent.attendance', 'Attendance'), value: `${attendance}%`, color: 'bg-green-500' },
    { label: t('dashboardStudent.creditsEarned', 'Credits Earned'), value: credits, color: 'bg-purple-500' },
    { label: t('dashboardStudent.gpa', 'GPA'), value: `${gpa} / 10`, color: 'bg-blue-500' },
  ]
}

const smartRecommendations = [
  { id: 1, type: 'Course', title: 'Advanced Machine Learning' },
  { id: 2, type: 'Internship', title: 'AI Research Intern at TechCorp' },
  { id: 3, type: 'Workshop', title: 'Data Science Bootcamp' },
  { id: 4, type: 'Conference', title: 'International AI Conference 2024' },
  { id: 5, type: 'Course', title: 'Cloud Computing Fundamentals' },
  { id: 6, type: 'Internship', title: 'Software Development Intern at InnovateX' },
  { id: 7, type: 'Workshop', title: 'Cybersecurity Essentials' },
  { id: 8, type: 'Conference', title: 'Tech Innovators Summit' },
  { id: 9, type: 'Course', title: 'Big Data Analytics' },
  { id: 10, type: 'Workshop', title: 'Blockchain Technology Workshop' },
  { id: 11, type: 'Study Group', title: 'AI/ML Study Group Chat' },
  { id: 12, type: 'Mentorship', title: 'Connect with Industry Mentors' },
  { id: 13, type: 'Project', title: 'Open Source Contribution Program' },
  { id: 14, type: 'Certification', title: 'AWS Cloud Practitioner Certification' },
  { id: 15, type: 'Hackathon', title: 'University Innovation Challenge 2024' },
  { id: 16, type: 'Network', title: 'Alumni Networking Event' },
  { id: 17, type: 'Skill', title: 'Advanced Python Programming' },
  { id: 18, type: 'Research', title: 'Undergraduate Research Assistant Position' },
  { id: 19, type: 'Club', title: 'Join Robotics Club' },
  { id: 20, type: 'Competition', title: 'National Coding Competition' },
]

const recentActivities = [
  {
    id: 1,
    title: 'AI Workshop Attendance',
    type: 'Workshop',
    date: '12 Mar 2024, 3:00 PM',
    status: 'approved',
    credits: 2,
    description: 'Attended AI workshop on machine learning basics.',
    documents: ['certificate_ai_workshop.pdf'],
  },
  {
    id: 2,
    title: 'Completed Data Science Certification',
    type: 'Certification',
    date: '5 Feb 2024',
    status: 'pending',
    credits: 3,
    description: 'Completed online data science certification.',
    documents: ['datascience_cert.pdf'],
  },
]

const quickActions = [
  { label: 'Check Activity Status', link: '/student/activities', icon: '📊' },
  { label: 'View Class Schedule', link: 'https://live-routine-smalakar.vercel.app/', icon: '📅' },
  { label: 'Check Grades', link: 'https://makaut1.ucanapply.com/smartexam/public/result-details', icon: '📈' },
]

const upcomingEvents = [
  {
    id: 1,
    title: 'Hackathon 2024',
    deadline: new Date(Date.now() + 86400000 * 5),
    date: new Date(Date.now() + 86400000 * 5).toLocaleDateString(),
    location: 'Auditorium A',
    description: 'Annual coding competition with prizes worth ₹50,000',
    priority: 'high',
    type: 'Competition'
  },
  {
    id: 2,
    title: 'Tech Fest',
    deadline: new Date(Date.now() + 86400000 * 10),
    date: new Date(Date.now() + 86400000 * 10).toLocaleDateString(),
    location: 'Campus Ground',
    description: 'Technology exhibition and workshops',
    priority: 'medium',
    type: 'Event'
  },
  {
    id: 3,
    title: 'AI Workshop',
    deadline: new Date(Date.now() + 86400000 * 3),
    date: new Date(Date.now() + 86400000 * 3).toLocaleDateString(),
    location: 'Lab 201',
    description: 'Hands-on session on machine learning basics',
    priority: 'high',
    type: 'Workshop'
  }
]

function Countdown({ deadline }) {
  const [timeLeft, setTimeLeft] = React.useState('')

  React.useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const diff = deadline - now
      if (diff <= 0) {
        setTimeLeft('Event started')
        clearInterval(interval)
        return
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((diff / (1000 * 60)) % 60)
      setTimeLeft(`${days}d ${hours}h ${minutes}m`)
    }, 60000)
    return () => clearInterval(interval)
  }, [deadline])

  return <span className="text-sm text-gray-500">{timeLeft}</span>
}

export default function DashboardStudent({ user }) {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const displayName = user?.username || 'Student'
  const summaryCards = generateUserStats(user?.username, t)

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} min-h-screen`}>
      <h1 className="text-3xl font-bold mb-4">
        <TypingAnimation text={`Welcome ${displayName}... ready to learn?`} />
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {summaryCards.map(({ label, value, color }) => (
          <div key={label} className={`p-4 rounded-lg shadow-lg ${color} text-white`}>
            <div className="text-xl font-semibold">{label}</div>
            <div className="text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Smart Recommendations */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="mr-2">💡</span>
            Smart Recommendations
          </h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {smartRecommendations.slice(0, 8).map((rec, index) => (
              <div
                key={rec.id}
                className="p-3 bg-gradient-to-r from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full mr-2 ${
                      rec.type === 'Course' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      rec.type === 'Internship' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                      rec.type === 'Workshop' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                      rec.type === 'Conference' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}>
                      {rec.type}
                    </span>
                    <span className="font-medium">{rec.title}</span>
                  </div>
                  <span className="text-gray-500">→</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activities */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="mr-2">📋</span>
            Recent Activities
          </h2>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div
                key={activity.id}
                className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{activity.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{activity.description}</p>
                  </div>
                  <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                    activity.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {activity.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{activity.date}</span>
                  <span>{activity.credits} credits</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Quick Actions */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="mr-2">⚡</span>
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <a
                key={index}
                href={action.link}
                target={action.link.startsWith('http') ? '_blank' : '_self'}
                rel={action.link.startsWith('http') ? 'noopener noreferrer' : ''}
                className="p-3 bg-gradient-to-r from-cyan-50 to-teal-100 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-lg hover:shadow-lg transition-all duration-200 text-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">{action.icon}</div>
                <div className="font-medium text-sm">{action.label}</div>
              </a>
            ))}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="mr-2">📅</span>
            Upcoming Events
          </h2>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div
                key={event.id}
                className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{event.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{event.description}</p>
                  </div>
                  <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ml-2 ${
                    event.priority === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                    event.priority === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }`}>
                    {event.priority}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{event.date} • {event.location}</span>
                  <Countdown deadline={event.deadline} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Progress Tracker */}
      <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <span className="mr-2">📊</span>
          Academic Progress
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2">Semester Progress</h3>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-2">
              <div className="bg-blue-500 h-4 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">75% of semester completed</p>
          </div>
          <div>
            <h3 className="font-medium mb-2">Credit Completion</h3>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-2">
              <div className="bg-green-500 h-4 rounded-full" style={{ width: '60%' }}></div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">60% of required credits earned</p>
          </div>
        </div>
      </section>
    </div>
  )
}
