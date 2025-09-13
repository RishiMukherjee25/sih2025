import React from 'react'
import { motion } from 'framer-motion'

const backdropVariants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
}

const modalVariants = {
  hidden: { y: "-100vh", opacity: 0 },
  visible: { y: "0", opacity: 1, transition: { delay: 0.2 } },
  exit: { y: "100vh", opacity: 0 },
}

export default function ContactSupportModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center z-50"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose}
    >
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-lg p-6 w-96 shadow-lg"
        variants={modalVariants}
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Contact Support</h2>
        <div className="space-y-4">
          <div className="p-4 border rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="text-lg font-semibold">Saurav Raj</h3>
            <p className="text-gray-600 dark:text-gray-300">Mobile: 70614 66325</p>
          </div>
          <div className="p-4 border rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="text-lg font-semibold">Debjit Mondal</h3>
            <p className="text-gray-600 dark:text-gray-300">Mobile: 95932 97414</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-md font-semibold"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  )
}
