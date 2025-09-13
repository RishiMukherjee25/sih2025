import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import backgroundVideo from '../assets/background-video.mp4'
import githubLogo from '../assets/github-logo.svg'
import googleLogo from '../assets/google-logo.svg'
import { useLanguage } from '../contexts/LanguageContext'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
}

const buttonVariants = {
  hover: {
    scale: 1.1,
    textShadow: '0px 0px 8px rgb(0, 255, 255)',
    boxShadow: '0px 0px 8px rgb(0, 255, 255)',
    transition: { yoyo: Infinity, duration: 0.3 },
  },
  tap: { scale: 0.95 },
}

const modalVariants = {
  hidden: { opacity: 0, y: '-100vh' },
  visible: { opacity: 1, y: '0', transition: { type: 'spring', stiffness: 120 } },
  exit: { opacity: 0, y: '100vh', transition: { ease: 'easeInOut' } },
}

export default function HomePage() {
  const { currentLanguage, changeLanguage, availableLanguages, t } = useLanguage()
  const navigate = useNavigate()
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const [userType, setUserType] = useState('student') // default user type
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [formData, setFormData] = useState({ email: '', password: '', name: '' })

  const handleLetsGetStarted = () => {
    setShowLogin(true)
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    setOtpSent(true)
  }

  const handleOtpSubmit = (e) => {
    e.preventDefault()
    setTimeout(() => {
      navigate('/dashboard')
    }, 1000)
  }

  return (
    <div className="relative min-h-screen overflow-hidden font-sans text-white">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
        src={backgroundVideo}
      />

      {/* Overlay */}
      <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-70 z-10" />

      {/* Content */}
      <motion.div
        className="relative z-20 flex flex-col items-center justify-center min-h-screen px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-6xl font-extrabold mb-12 text-cyan-400"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        >
          {t('homepage.title', 'Smart Student Hub')}
        </motion.h1>

        <motion.div className="flex space-x-6 mb-12">
          <motion.button
            className="px-12 py-4 bg-cyan-500 rounded-lg font-semibold shadow-lg hover:bg-cyan-600"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => alert(t('homepage.howToUseAlert', 'How to Use: This feature will be implemented soon!'))}
          >
            {t('homepage.howToUse', 'How to Use')}
          </motion.button>

          <motion.button
            className="px-12 py-4 bg-transparent border border-cyan-500 rounded-lg font-semibold shadow-lg hover:bg-cyan-600 hover:text-white"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={handleLetsGetStarted}
          >
            {t('homepage.letsGetStarted', "Let's Get Started")}
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {showLogin && !otpSent && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90 z-30"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.form
                className="bg-gray-900 p-10 rounded-lg shadow-lg w-full max-w-md"
                onSubmit={handleLoginSubmit}
              >
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">{t('homepage.login', 'Login')}</h2>

                <label className="block mb-4">
                  {t('homepage.email', 'Email')}:
                  <input
                    type="email"
                    required
                    className="w-full p-3 rounded bg-gray-800 text-white mt-1"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    aria-label={t('homepage.email', 'Email')}
                  />
                </label>

                <label className="block mb-4">
                  {t('homepage.password', 'Password')}:
                  <input
                    type="password"
                    required
                    className="w-full p-3 rounded bg-gray-800 text-white mt-1"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    aria-label={t('homepage.password', 'Password')}
                  />
                </label>

                <label className="block mb-6">
                  {t('homepage.loginAs', 'Login as')}:
                  <select
                    className="w-full p-3 rounded bg-gray-800 text-white mt-1"
                    value={userType}
                    onChange={(e) => setUserType(e.target.value)}
                  >
                    <option value="student">{t('roles.student', 'Student')}</option>
                    <option value="faculty">{t('roles.faculty', 'Faculty')}</option>
                    <option value="admin">{t('roles.admin', 'Admin')}</option>
                  </select>
                </label>

                <button
                  type="submit"
                  className="w-full py-4 bg-cyan-500 rounded font-semibold hover:bg-cyan-600"
                >
                  {t('homepage.sendOtp', 'Send OTP')}
                </button>

                <div className="mt-6 flex justify-between items-center">
                  <button
                    type="button"
                    className="text-cyan-400 underline"
                    onClick={() => {
                      setShowLogin(false)
                      setShowRegister(true)
                    }}
                  >
                    {t('homepage.register', 'Register')}
                  </button>

                  <div className="flex space-x-6">
                    <button
                      type="button"
                      className="flex items-center space-x-3 bg-gray-800 px-4 py-3 rounded hover:bg-gray-700"
                      onClick={() => alert('GitHub login not implemented')}
                    >
                      <img src={githubLogo} alt="GitHub" className="w-6 h-6" />
                      <span>GitHub</span>
                    </button>
                    <button
                      type="button"
                      className="flex items-center space-x-3 bg-gray-800 px-4 py-3 rounded hover:bg-gray-700"
                      onClick={() => alert('Google login not implemented')}
                    >
                      <img src={googleLogo} alt="Google" className="w-6 h-6" />
                      <span>Google</span>
                    </button>
                  </div>
                </div>
              </motion.form>
            </motion.div>
          )}

          {otpSent && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90 z-30"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.form
                className="bg-gray-900 p-10 rounded-lg shadow-lg w-full max-w-md"
                onSubmit={handleOtpSubmit}
              >
                <h2 className="text-3xl font-bold mb-6 text-cyan-400">{t('homepage.enterOtp', 'Enter OTP')}</h2>
              <p className="mb-6">{t('homepage.otpSentTo', 'An OTP has been sent to your email')}: {formData.email}</p>
              <input
                type="text"
                maxLength={6}
                required
                className="w-full p-3 rounded bg-gray-800 text-white mb-6"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                aria-label="OTP"
              />
              <button
                type="submit"
                className="w-full py-4 bg-cyan-500 rounded font-semibold hover:bg-cyan-600"
              >
                {t('homepage.verifyOtp', 'Verify OTP')}
              </button>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Language Selector */}
        <div className="absolute top-4 right-4 z-30 bg-gray-900 bg-opacity-70 rounded-md p-2 flex space-x-2">
          {availableLanguages.map(({ code, flag }) => (
            <button
              key={code}
              onClick={() => changeLanguage(code)}
              className={`text-xl ${currentLanguage === code ? 'opacity-100' : 'opacity-50'} hover:opacity-100 transition-opacity`}
              aria-label={`Change language to ${code}`}
            >
              {flag}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
