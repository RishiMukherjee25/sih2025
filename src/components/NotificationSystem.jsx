import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Typing Animation Component
const TypingAnimation = ({ text, speed = 100, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (delay > 0) {
      const delayTimer = setTimeout(() => {
        setIsTyping(true)
      }, delay)
      return () => clearTimeout(delayTimer)
    } else {
      setIsTyping(true)
    }
  }, [delay])

  useEffect(() => {
    if (!isTyping || currentIndex >= text.length) return

    const timer = setTimeout(() => {
      setDisplayText(prev => prev + text[currentIndex])
      setCurrentIndex(prev => prev + 1)
    }, speed)

    return () => clearTimeout(timer)
  }, [currentIndex, text, speed, isTyping])

  return (
    <span className="inline-block">
      {displayText}
      {isTyping && currentIndex < text.length && (
        <span className="animate-pulse text-cyan-400">|</span>
      )}
    </span>
  )
}

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([])
  const [isScheduled, setIsScheduled] = useState(false)

  // Auto-remove notifications after 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setNotifications(prev =>
        prev.filter(notification => Date.now() - notification.timestamp.getTime() < 5000)
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id))
  }, [])

  const addNotification = useCallback((type, title, message, hasTyping = false) => {
    const now = Date.now()

    // Prevent duplicate notifications within 3 seconds
    setNotifications(prev => {
      const recentNotification = prev.find(n =>
        n.title === title && n.message === message && (now - n.timestamp.getTime()) < 3000
      )

      if (recentNotification) {
        return prev // Skip duplicate notification
      }

      const newNotification = {
        id: now,
        type,
        title,
        message,
        hasTyping,
        timestamp: new Date(),
      }

      // Play sound notification
      playNotificationSound(type)

      return [newNotification, ...prev]
    })
  }, [])

  // Automatic notification scheduler - only run once
  useEffect(() => {
    if (isScheduled) return // Prevent multiple scheduling

    setIsScheduled(true)

    const notificationSchedule = [
      { delay: 5000, type: 'success', title: 'Welcome back rishimlv!', message: 'Successfully logged into Smart Student Hub!', hasTyping: true },
      { delay: 20000, type: 'info', title: 'Tip', message: 'Check out your dashboard for recent activities.' },
      { delay: 40000, type: 'update', title: 'Profile Updated', message: 'Your profile information has been updated successfully.' },
      { delay: 65000, type: 'success', title: 'Activity Submitted', message: 'Your project submission has been received!' },
      { delay: 90000, type: 'warning', title: 'Deadline Approaching', message: 'Math assignment due in 2 hours.' },
      { delay: 120000, type: 'error', title: 'Connection Issue', message: 'Unable to sync data. Please check your connection.' },
      { delay: 150000, type: 'success', title: 'Achievement Unlocked', message: 'Congratulations! You completed 5 activities this week.' },
      { delay: 180000, type: 'update', title: 'New Message', message: 'You have a new message from your faculty advisor.' },
      { delay: 210000, type: 'info', title: 'System Update', message: 'New features available in the Analytics section.' },
      { delay: 240000, type: 'success', title: 'Portfolio Generated', message: 'Your academic portfolio has been generated successfully!' },
    ]

    const timers = notificationSchedule.map(({ delay, type, title, message, hasTyping }) => {
      return setTimeout(() => {
        addNotification(type, title, message, hasTyping)
      }, delay)
    })

    // Cleanup function to clear all timers
    return () => {
      timers.forEach(timer => clearTimeout(timer))
    }
  }, [isScheduled, addNotification])

  const playNotificationSound = (type) => {
    // Create audio context for notification sounds
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      // Different frequencies for different notification types
      const frequencies = {
        success: 800,
        error: 400,
        warning: 600,
        info: 500,
      }

      oscillator.frequency.setValueAtTime(frequencies[type] || 500, audioContext.currentTime)
      oscillator.type = 'sine'

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.3)
    } catch (error) {
      // Fallback: no sound if Web Audio API is not supported
      console.log('Notification sound not supported')
    }
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      case 'info':
        return 'ℹ️'
      case 'update':
        return '🔄'
      default:
        return '📢'
    }
  }

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-500'
      case 'error':
        return 'bg-red-500'
      case 'warning':
        return 'bg-yellow-500'
      case 'info':
        return 'bg-blue-500'
      case 'update':
        return 'bg-purple-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300, scale: 0.3 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.5, transition: { duration: 0.2 } }}
            className="bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-lg max-w-sm"
          >
            <div className="flex items-start space-x-3">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white ${getNotificationColor(notification.type)}`}>
                {getNotificationIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">
                  {notification.hasTyping ? (
                    <TypingAnimation text={notification.title} speed={80} delay={500} />
                  ) : (
                    notification.title
                  )}
                </p>
                <p className="text-sm text-gray-300 mt-1">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {notification.timestamp.toLocaleTimeString()}
                </p>
              </div>
              <button
                onClick={() => removeNotification(notification.id)}
                className="flex-shrink-0 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>


    </div>
  )
}

export default NotificationSystem
