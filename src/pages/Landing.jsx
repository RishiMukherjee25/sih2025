import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Landing() {
  return (
    <motion.div
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white font-sans min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.header
        className="p-6 flex justify-between items-center"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-3xl font-bold text-cyan-400">Smart Student Hub</h1>
        <nav>
          <Link to="/login" className="text-cyan-300 hover:text-cyan-500 mx-3">Dashboard</Link>
          <Link to="/login" className="text-cyan-300 hover:text-cyan-500 mx-3">Activities</Link>
          <Link to="/login" className="text-cyan-300 hover:text-cyan-500 mx-3">Faculty</Link>
          <Link to="/login" className="text-cyan-300 hover:text-cyan-500 mx-3">Portfolio</Link>
        </nav>
      </motion.header>
      <motion.main
        className="flex flex-col items-center justify-center flex-grow px-4"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <h2 className="text-5xl font-extrabold mb-4 text-white">
          Revolutionize your academic journey
        </h2>
        <p className="max-w-xl text-center text-gray-300 mb-8">
          Our cutting-edge platform designed for modern students and faculty. Track activities, manage approvals, and showcase achievements.
        </p>
        <div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/login"
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              Get Started
            </Link>
          </motion.div>
          <motion.button
            type="button"
            className="ml-4 bg-transparent border border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch Demo
          </motion.button>
        </div>
      </motion.main>
      <motion.footer
        className="p-6 text-center text-gray-500 text-sm"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        &copy; 2025 Smart Student Hub. All rights reserved.
      </motion.footer>
    </motion.div>
  )
}
