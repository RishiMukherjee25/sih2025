import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const studentPortfolioData = {
  personal: {
    name: 'John Doe',
    age: 21,
    department: 'CSE',
    year: 3,
    experience: '2 years',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'],
    bio: 'Passionate computer science student with experience in web development and data analysis.'
  }
}

const insightData = {
  personal: {
    name: 'Dr. Rajesh Kumar',
    age: 45,
    experience: '15 years',
    title: 'Professor of Computer Science',
    email: 'rajesh.kumar@university.edu',
    location: 'Mumbai, India',
    bio: 'Experienced professor with expertise in AI and machine learning. Passionate about mentoring students and advancing research in computer science.'
  },
  programmingLanguages: ['Python', 'Java', 'C++', 'JavaScript', 'R'],
  communicationLanguages: ['English', 'Hindi', 'Marathi'],
  skills: ['Machine Learning', 'Data Science', 'Web Development', 'Teaching', 'Research'],
  expertise: ['Artificial Intelligence', 'Computer Vision', 'Natural Language Processing', 'Deep Learning'],
  achievements: [
    { id: 1, title: 'Best Teacher Award', description: 'Awarded for outstanding teaching in 2023', date: '2023-12-01', category: 'Academic' },
    { id: 2, title: 'Published 20+ Research Papers', description: 'Published in top-tier journals', date: '2023-06-15', category: 'Research' },
    { id: 3, title: 'AI Workshop Organizer', description: 'Organized national AI workshop', date: '2023-03-20', category: 'Leadership' },
    { id: 4, title: 'IEEE Senior Member', description: 'Senior member of IEEE Computer Society', date: '2022-11-10', category: 'Professional' },
  ]
}

export default function Portfolio({ user }) {
  const [activeSection, setActiveSection] = useState('overview')
  const insightRef = useRef()

  const shareInsight = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    alert('Insight link copied to clipboard!')
  }

  const downloadPDF = async () => {
    const element = insightRef.current
    const canvas = await html2canvas(element)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF()
    const imgWidth = 210
    const pageHeight = 295
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    let heightLeft = imgHeight
    let position = 0

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }

    pdf.save(user?.role === 'student' ? `${user.username}_Portfolio.pdf` : 'Dr_Rajesh_Kumar_Insight.pdf')
  }

  const renderSection = () => {
    if (user?.role === 'student') {
      const data = studentPortfolioData.personal
      switch (activeSection) {
        case 'overview':
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg p-6 shadow-xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Personal Information</h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong className="text-cyan-400">Name:</strong> {data.name}</p>
                    <p><strong className="text-cyan-400">Age:</strong> {data.age}</p>
                    <p><strong className="text-cyan-400">Department:</strong> {data.department}</p>
                    <p><strong className="text-cyan-400">Year:</strong> {data.year}</p>
                    <p><strong className="text-cyan-400">Experience:</strong> {data.experience}</p>
                    <p><strong className="text-cyan-400">Skills:</strong> {data.skills.join(', ')}</p>
                  </div>
                </motion.div>
                <motion.div
                  className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg p-6 shadow-xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Bio</h3>
                  <p className="text-gray-300 leading-relaxed">{data.bio}</p>
                </motion.div>
              </div>
            </motion.div>
          )
        default:
          return null
      }
    } else {
      switch (activeSection) {
        case 'overview':
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg p-6 shadow-xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Personal Information</h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong className="text-cyan-400">Name:</strong> {insightData.personal.name}</p>
                    <p><strong className="text-cyan-400">Age:</strong> {insightData.personal.age}</p>
                    <p><strong className="text-cyan-400">Experience:</strong> {insightData.personal.experience}</p>
                    <p><strong className="text-cyan-400">Title:</strong> {insightData.personal.title}</p>
                    <p><strong className="text-cyan-400">Email:</strong> {insightData.personal.email}</p>
                    <p><strong className="text-cyan-400">Location:</strong> {insightData.personal.location}</p>
                  </div>
                </motion.div>
                <motion.div
                  className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg p-6 shadow-xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Bio</h3>
                  <p className="text-gray-300 leading-relaxed">{insightData.personal.bio}</p>
                </motion.div>
              </div>
            </motion.div>
          )
        case 'programmingLanguages':
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">Programming Languages</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {insightData.programmingLanguages.map((lang, index) => (
                  <motion.div
                    key={lang}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-4 text-center text-white font-semibold shadow-lg"
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {lang}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        case 'communicationLanguages':
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">Communication Languages</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {insightData.communicationLanguages.map((lang, index) => (
                  <motion.div
                    key={lang}
                    className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-4 text-center text-white font-semibold shadow-lg"
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {lang}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        case 'skills':
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insightData.skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg p-6 shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <h3 className="text-lg font-semibold text-white">{skill}</h3>
                    <div className="w-full bg-gray-700 rounded-full h-3 mt-2">
                      <motion.div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: '90%' }}
                        transition={{ delay: index * 0.2, duration: 1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        case 'expertise':
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">Expertise</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insightData.expertise.map((exp, index) => (
                  <motion.div
                    key={exp}
                    className="bg-gradient-to-br from-purple-800 to-pink-800 rounded-lg p-6 shadow-xl"
                    whileHover={{ scale: 1.02, rotate: 1 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <h3 className="text-lg font-semibold text-white">{exp}</h3>
                    <p className="text-gray-300 mt-2">Advanced knowledge and experience in this field.</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        case 'achievements':
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insightData.achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg p-6 shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-white">{achievement.title}</h3>
                      <span className="px-2 py-1 bg-cyan-600 text-xs rounded-full">{achievement.category}</span>
                    </div>
                    <p className="text-gray-300 mb-2">{achievement.description}</p>
                    <p className="text-sm text-gray-500">{achievement.date}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        default:
          return null
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <motion.div
        className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-20 px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-6xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {user?.role === 'faculty' ? 'Insight' : 'Portfolio'}
          </motion.h1>
          <motion.p
            className="text-xl mb-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {user?.role === 'faculty' ? insightData.personal.name : studentPortfolioData.personal.name} - {user?.role === 'faculty' ? insightData.personal.title : 'Student'}
          </motion.p>
          <motion.p
            className="text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {user?.role === 'faculty' ? insightData.personal.bio : studentPortfolioData.personal.bio}
          </motion.p>
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="bg-gray-900 py-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto px-8">
          <div className="flex flex-wrap justify-center space-x-4 space-y-2 md:space-y-0">
            {user?.role === 'student' ? (
              ['overview'].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-4 py-2 rounded-md capitalize transition-all duration-300 ${
                    activeSection === section
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {section.replace(/([A-Z])/g, ' $1').trim()}
                </motion.button>
              ))
            ) : (
              ['overview', 'programmingLanguages', 'communicationLanguages', 'skills', 'expertise', 'achievements'].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-4 py-2 rounded-md capitalize transition-all duration-300 ${
                    activeSection === section
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {section.replace(/([A-Z])/g, ' $1').trim()}
                </motion.button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Insight Content */}
      <div ref={insightRef} className="max-w-4xl mx-auto px-8 py-12">
        {renderSection()}
      </div>

      {/* Action Buttons */}
      <motion.div
        className="bg-gray-900 py-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="max-w-4xl mx-auto px-8 flex justify-center space-x-4">
          <motion.button
            onClick={downloadPDF}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-3 rounded-md font-semibold shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            📄 Download PDF
          </motion.button>
          <motion.button
            onClick={shareInsight}
            className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-6 py-3 rounded-md font-semibold shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🔗 Share Insight
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
