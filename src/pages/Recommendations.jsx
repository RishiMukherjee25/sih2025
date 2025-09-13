import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'
import { motion } from 'framer-motion'

const recommendedItems = [
  {
    id: 1,
    type: 'Course',
    title: 'Advanced Machine Learning',
    platform: 'Coursera',
    duration: '6 weeks',
    creditPoints: 4,
    languages: ['Python', 'AI', 'Machine Learning'],
    link: 'https://www.coursera.org/learn/advanced-machine-learning',
  },
  {
    id: 2,
    type: 'Internship',
    title: 'AI Research Intern at TechCorp',
    platform: 'TechCorp',
    duration: '3 months',
    creditPoints: 3,
    languages: ['Python', 'AI', 'Automation'],
    link: 'https://techcorp.com/internships/ai-research',
  },
  {
    id: 3,
    type: 'Workshop',
    title: 'Data Science Bootcamp',
    platform: 'DataScience Bootcamp',
    duration: '2 weeks',
    creditPoints: 2,
    languages: ['Python', 'Data Science', 'AI'],
    link: 'https://datasciencebootcamp.com',
  },
  {
    id: 4,
    type: 'Conference',
    title: 'International AI Conference 2024',
    platform: 'AI Conf',
    duration: '3 days',
    creditPoints: 1,
    languages: ['AI', 'Automation'],
    link: 'https://aiconf2024.org',
  },
  {
    id: 5,
    type: 'Course',
    title: 'Cloud Computing Fundamentals',
    platform: 'edX',
    duration: '5 weeks',
    creditPoints: 3,
    languages: ['Cloud', 'AWS', 'Azure'],
    link: 'https://www.edx.org/course/cloud-computing-fundamentals',
  },
  {
    id: 6,
    type: 'Internship',
    title: 'Software Development Intern at InnovateX',
    platform: 'InnovateX',
    duration: '4 months',
    creditPoints: 4,
    languages: ['Java', 'React.js', 'Node.js'],
    link: 'https://innovatex.com/internships/software-dev',
  },
  {
    id: 7,
    type: 'Workshop',
    title: 'Cybersecurity Essentials',
    platform: 'Cybersecurity Essentials',
    duration: '1 week',
    creditPoints: 2,
    languages: ['Security', 'Networking'],
    link: 'https://cybersecurityessentials.com',
  },
  {
    id: 8,
    type: 'Conference',
    title: 'Tech Innovators Summit',
    platform: 'Tech Innovators',
    duration: '2 days',
    creditPoints: 1,
    languages: ['Tech', 'Innovation'],
    link: 'https://techinnovatorssummit.com',
  },
  {
    id: 9,
    type: 'Course',
    title: 'Big Data Analytics',
    platform: 'Coursera',
    duration: '6 weeks',
    creditPoints: 3,
    languages: ['Big Data', 'Data Science', 'Python'],
    link: 'https://www.coursera.org/learn/big-data-analytics',
  },
  {
    id: 10,
    type: 'Workshop',
    title: 'Blockchain Technology Workshop',
    platform: 'Blockchain Workshop',
    duration: '3 days',
    creditPoints: 2,
    languages: ['Blockchain', 'Cryptography'],
    link: 'https://blockchainworkshop.com',
  },
]

const studentCommunities = [
  {
    name: 'Techno Main Salt Lake',
    course: 'BTech',
  },
  {
    name: 'Techno University',
    course: 'MBA',
  },
  {
    name: 'SNU',
    course: 'BCA',
  },
  {
    name: 'Heritage',
    course: 'MTech',
  },
  {
    name: 'IEM',
    course: 'MCA',
  },
  {
    name: 'IIHM',
    course: 'PhD',
  },
  {
    name: 'Jadavpur University',
    course: 'MSc',
  },
  {
    name: 'Netaji',
    course: 'BSc',
  },
  {
    name: 'NIPS',
    course: 'MCom',
  },
  {
    name: 'TINT',
    course: 'BCom',
  },
]

const cardVariants = {
  hover: {
    scale: 1.05,
    rotateY: 10,
    transition: { duration: 0.3 },
  },
  tap: {
    scale: 0.95,
    rotateY: 0,
    transition: { duration: 0.2 },
  },
}

export default function Recommendations() {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const [activeCommunity, setActiveCommunity] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')

  const handleCommunityClick = (community) => {
    setActiveCommunity(community)
    setMessages([]) // Reset messages or load from backend if implemented
  }

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return
    const message = {
      id: Date.now(),
      text: newMessage,
      sender: 'You',
      timestamp: new Date().toLocaleTimeString(),
    }
    setMessages((prev) => [...prev, message])
    setNewMessage('')
  }

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} min-h-screen`}>
      <h1 className="text-3xl font-bold mb-6">Smart Recommendations</h1>

      <section className="mb-8 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Top 10 Recommendations for Your Career Growth</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedItems.map(item => (
            <motion.div
              key={item.id}
              className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg cursor-pointer bg-white dark:bg-gray-900"
              variants={cardVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p><strong>Type:</strong> {item.type}</p>
              <p><strong>Platform:</strong> {item.platform}</p>
              <p><strong>Duration:</strong> {item.duration}</p>
              <p><strong>Credit Points:</strong> {item.creditPoints}</p>
              <p><strong>Languages/Technologies:</strong> {item.languages.join(', ')}</p>
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:underline mt-2 inline-block">
                Learn More
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          <h2 className="text-2xl font-semibold mb-4">Student Community</h2>
          <ul className="space-y-3 max-h-[400px] overflow-y-auto">
            {studentCommunities.map((community, index) => (
              <li
                key={index}
                className={`cursor-pointer p-3 rounded-md ${
                  activeCommunity === community ? 'bg-cyan-500 text-white' : 'bg-gray-100 dark:bg-gray-700'
                }`}
                onClick={() => handleCommunityClick(community)}
              >
                {community.name} - {community.course}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:w-2/3 flex flex-col bg-gray-50 dark:bg-gray-900 rounded-lg p-4 shadow-lg">
          <h3 className="text-xl font-semibold mb-4">
            {activeCommunity ? `Group Discussion - ${activeCommunity.name} (${activeCommunity.course})` : 'Select a community to join the discussion'}
          </h3>

          <div className="flex-grow overflow-y-auto mb-4 max-h-[300px] space-y-2 border border-gray-300 dark:border-gray-700 rounded p-3 bg-white dark:bg-gray-800">
            {messages.length === 0 && <p className="text-gray-500">No messages yet. Start the conversation!</p>}
            {messages.map((msg) => (
              <div key={msg.id} className="p-2 rounded bg-cyan-200 dark:bg-cyan-700 text-gray-900 dark:text-white">
                <div className="text-sm font-semibold">{msg.sender}</div>
                <div>{msg.text}</div>
                <div className="text-xs text-gray-600 dark:text-gray-300">{msg.timestamp}</div>
              </div>
            ))}
          </div>

          <div className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-grow rounded border border-gray-300 dark:border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button
              onClick={handleSendMessage}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded"
            >
              Send
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
