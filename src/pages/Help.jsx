import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'
import ContactSupportModal from '../components/ContactSupportModal'
import UserGuide from '../components/UserGuide'
import TipsAndTricks from '../components/TipsAndTricks'

export default function Help() {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const [isContactSupportOpen, setContactSupportOpen] = useState(false)
  const [showUserGuide, setShowUserGuide] = useState(false)
  const [showTips, setShowTips] = useState(false)

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} min-h-screen`}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Help Center</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-xl font-semibold mb-3">Contact Support</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Get help from our support team for any issues or questions you may have.
            </p>
            <button
              onClick={() => setContactSupportOpen(true)}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded-md font-semibold transition-colors"
            >
              Contact Support
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-semibold mb-3">User Guide</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Learn how to use the platform effectively with our comprehensive user guide.
            </p>
            <button
              onClick={() => {
                setShowUserGuide(true)
                setShowTips(false)
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-semibold transition-colors"
            >
              View Guide
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-xl font-semibold mb-3">Tips & Tricks</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Discover useful tips and tricks to make the most of your experience.
            </p>
            <button
              onClick={() => {
                setShowTips(true)
                setShowUserGuide(false)
              }}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold transition-colors"
            >
              View Tips
            </button>
          </div>
        </div>

        {isContactSupportOpen && (
          <ContactSupportModal isOpen={isContactSupportOpen} onClose={() => setContactSupportOpen(false)} />
        )}

        {showUserGuide && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-8"
          >
            <UserGuide />
          </motion.div>
        )}

        {showTips && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-8"
          >
            <TipsAndTricks />
          </motion.div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium mb-2">How do I reset my password?</h3>
              <p className="text-gray-600 dark:text-gray-400">
                You can reset your password by clicking on "Forgot Password" on the login page and following the instructions sent to your email.
              </p>
            </div>
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium mb-2">How do I update my profile information?</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Navigate to your profile settings and click on "Edit Profile" to update your personal information.
              </p>
            </div>
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium mb-2">How do I contact technical support?</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Use the "Contact Support" button above to reach our technical support team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
