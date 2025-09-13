import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'

// Mock data for users
const mockUsers = [
  { id: 1, name: 'Dr. Sarah Johnson', role: 'faculty', avatar: '👩‍🏫', status: 'online', department: 'Computer Science' },
  { id: 2, name: 'Prof. Michael Chen', role: 'faculty', avatar: '👨‍🏫', status: 'online', department: 'Mathematics' },
  { id: 3, name: 'Dr. Emily Davis', role: 'faculty', avatar: '👩‍⚕️', status: 'away', department: 'Physics' },
  { id: 4, name: 'Alex Thompson', role: 'student', avatar: '👨‍🎓', status: 'online', year: '3rd Year' },
  { id: 5, name: 'Maria Rodriguez', role: 'student', avatar: '👩‍🎓', status: 'online', year: '2nd Year' },
  { id: 6, name: 'James Wilson', role: 'student', avatar: '👨‍💻', status: 'offline', year: '4th Year' },
  { id: 7, name: 'Lisa Chen', role: 'student', avatar: '👩‍🔬', status: 'online', year: '3rd Year' },
  { id: 8, name: 'David Kumar', role: 'student', avatar: '👨‍🎨', status: 'away', year: '2nd Year' },
]

// Mock messages
const mockMessages = [
  {
    id: 1,
    senderId: 1,
    senderName: 'Dr. Sarah Johnson',
    senderAvatar: '👩‍🏫',
    content: 'Hello everyone! Welcome to the Computer Science study group.',
    timestamp: new Date(Date.now() - 3600000),
    type: 'text'
  },
  {
    id: 2,
    senderId: 4,
    senderName: 'Alex Thompson',
    senderAvatar: '👨‍🎓',
    content: 'Hi Dr. Johnson! Thanks for creating this group.',
    timestamp: new Date(Date.now() - 3300000),
    type: 'text'
  },
  {
    id: 3,
    senderId: 5,
    senderName: 'Maria Rodriguez',
    senderAvatar: '👩‍🎓',
    content: 'Here\'s the algorithm flowchart I was working on.',
    timestamp: new Date(Date.now() - 3000000),
    type: 'image',
    mediaUrl: 'https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=Algorithm+Flowchart',
    mediaName: 'algorithm_flowchart.png'
  },
  {
    id: 4,
    senderId: 1,
    senderName: 'Dr. Sarah Johnson',
    senderAvatar: '👩‍🏫',
    content: 'Great work, Maria! This looks comprehensive.',
    timestamp: new Date(Date.now() - 2700000),
    type: 'text'
  },
  {
    id: 5,
    senderId: 7,
    senderName: 'Lisa Chen',
    senderAvatar: '👩‍🔬',
    content: 'Check out this research paper on machine learning.',
    timestamp: new Date(Date.now() - 2400000),
    type: 'link',
    linkUrl: 'https://arxiv.org/abs/2001.08361',
    linkTitle: 'Attention Is All You Need',
    linkDescription: 'The seminal paper on transformer architecture.'
  },
  {
    id: 6,
    senderId: 2,
    senderName: 'Prof. Michael Chen',
    senderAvatar: '👨‍🏫',
    content: 'What do you think about the upcoming midterm?',
    timestamp: new Date(Date.now() - 1800000),
    type: 'poll',
    pollQuestion: 'How prepared are you for the midterm?',
    pollOptions: [
      { id: 1, text: 'Very prepared', votes: 3 },
      { id: 2, text: 'Somewhat prepared', votes: 5 },
      { id: 3, text: 'Need more study time', votes: 2 },
      { id: 4, text: 'Completely unprepared', votes: 0 }
    ],
    userVote: null
  }
]

export default function Chat() {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const [selectedUser, setSelectedUser] = useState(null)
  const [messages, setMessages] = useState(mockMessages)
  const [newMessage, setNewMessage] = useState('')
  const [showUserList, setShowUserList] = useState(true)
  const [showPollCreator, setShowPollCreator] = useState(false)
  const [pollQuestion, setPollQuestion] = useState('')
  const [pollOptions, setPollOptions] = useState(['', ''])
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const messagesEndRef = useRef(null)
  const fileInputRef = useRef(null)
  const typingTimeoutRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: messages.length + 1,
      senderId: 999, // Current user ID
      senderName: 'rishimlv2024',
      senderAvatar: '👤',
      content: newMessage,
      timestamp: new Date(),
      type: 'text'
    }

    setMessages([...messages, message])
    setNewMessage('')
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Simulate file upload
    const message = {
      id: messages.length + 1,
      senderId: 999,
      senderName: 'rishimlv2024',
      senderAvatar: '👤',
      content: `Shared a file: ${file.name}`,
      timestamp: new Date(),
      type: file.type.startsWith('image/') ? 'image' : 'file',
      mediaUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      mediaName: file.name,
      fileSize: `${(file.size / 1024).toFixed(1)} KB`
    }

    setMessages([...messages, message])
  }

  const handleCreatePoll = () => {
    if (!pollQuestion.trim() || pollOptions.filter(opt => opt.trim()).length < 2) return

    const message = {
      id: messages.length + 1,
      senderId: 999,
      senderName: 'rishimlv2024',
      senderAvatar: '👤',
      content: `Created a poll: ${pollQuestion}`,
      timestamp: new Date(),
      type: 'poll',
      pollQuestion,
      pollOptions: pollOptions.filter(opt => opt.trim()).map((opt, index) => ({
        id: index + 1,
        text: opt,
        votes: 0
      })),
      userVote: null
    }

    setMessages([...messages, message])
    setPollQuestion('')
    setPollOptions(['', ''])
    setShowPollCreator(false)
  }

  const handleVote = (messageId, optionId) => {
    setMessages(messages.map(msg => {
      if (msg.id === messageId && msg.type === 'poll') {
        const updatedOptions = msg.pollOptions.map(opt =>
          opt.id === optionId
            ? { ...opt, votes: opt.votes + 1 }
            : opt
        )
        return { ...msg, pollOptions: updatedOptions, userVote: optionId }
      }
      return msg
    }))
  }

  const addPollOption = () => {
    setPollOptions([...pollOptions, ''])
  }

  const updatePollOption = (index, value) => {
    const updated = [...pollOptions]
    updated[index] = value
    setPollOptions(updated)
  }

  const removePollOption = (index) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index))
    }
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (date) => {
    const today = new Date()
    const messageDate = new Date(date)

    if (messageDate.toDateString() === today.toDateString()) {
      return 'Today'
    }

    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (messageDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday'
    }

    return messageDate.toLocaleDateString()
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
            💬 Chat & Communication
          </h1>
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
            Connect with faculty and fellow students
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Users Sidebar */}
          <div className={`lg:col-span-1 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-4`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Users</h2>
              <button
                onClick={() => setShowUserList(!showUserList)}
                className={`lg:hidden p-1 rounded ${theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
              >
                {showUserList ? '👆' : '👇'}
              </button>
            </div>

            {(showUserList || window.innerWidth >= 1024) && (
              <div className="space-y-2">
                {mockUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
                      selectedUser?.id === user.id
                        ? theme === 'dark' ? 'bg-cyan-600' : 'bg-cyan-100'
                        : theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="relative">
                      <span className="text-2xl">{user.avatar}</span>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 ${
                        theme === 'dark' ? 'border-gray-800' : 'border-white'
                      } ${
                        user.status === 'online' ? 'bg-green-500' :
                        user.status === 'away' ? 'bg-yellow-500' : 'bg-gray-500'
                      }`} />
                    </div>
                    <div className="ml-3 flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{user.name}</p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        {user.role === 'faculty' ? user.department : user.year}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      user.role === 'faculty'
                        ? theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800'
                        : theme === 'dark' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-800'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Chat Area */}
          <div className={`lg:col-span-3 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg flex flex-col h-[600px]`}>
            {/* Chat Header */}
            <div className={`p-4 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {selectedUser ? (
                    <>
                      <span className="text-2xl mr-3">{selectedUser.avatar}</span>
                      <div>
                        <h3 className="font-semibold">{selectedUser.name}</h3>
                        <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                          {selectedUser.role === 'faculty' ? `Professor • ${selectedUser.department}` : `Student • ${selectedUser.year}`}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div>
                      <h3 className="font-semibold">General Chat</h3>
                      <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        {mockUsers.filter(u => u.status === 'online').length} online
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setShowPollCreator(!showPollCreator)}
                    className={`p-2 rounded-lg transition-colors duration-200 ${
                      theme === 'dark'
                        ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                    title="Create Poll"
                  >
                    📊
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className={`p-2 rounded-lg transition-colors duration-200 ${
                      theme === 'dark'
                        ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                    title="Share File"
                  >
                    📎
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    accept="image/*,audio/*,video/*,.pdf,.doc,.docx,.txt"
                  />
                </div>
              </div>
            </div>

            {/* Poll Creator */}
            {showPollCreator && (
              <div className={`p-4 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <h4 className="font-semibold mb-3">Create Poll</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Enter your question..."
                    value={pollQuestion}
                    onChange={(e) => setPollQuestion(e.target.value)}
                    className={`w-full px-3 py-2 rounded-md ${
                      theme === 'dark'
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                    } border focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                  />
                  {pollOptions.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder={`Option ${index + 1}`}
                        value={option}
                        onChange={(e) => updatePollOption(index, e.target.value)}
                        className={`flex-1 px-3 py-2 rounded-md ${
                          theme === 'dark'
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                            : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                        } border focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                      />
                      {pollOptions.length > 2 && (
                        <button
                          onClick={() => removePollOption(index)}
                          className="p-2 text-red-500 hover:bg-red-100 rounded"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                  <div className="flex space-x-2">
                    <button
                      onClick={addPollOption}
                      className="px-3 py-1 bg-cyan-500 hover:bg-cyan-600 text-white rounded text-sm"
                    >
                      + Add Option
                    </button>
                    <button
                      onClick={handleCreatePoll}
                      className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm"
                    >
                      Create Poll
                    </button>
                    <button
                      onClick={() => setShowPollCreator(false)}
                      className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="flex space-x-3">
                  <div className="flex-shrink-0">
                    <span className="text-xl">{message.senderAvatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-sm">{message.senderName}</span>
                      <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        {formatTime(message.timestamp)}
                      </span>
                    </div>

                    {message.type === 'text' && (
                      <div className={`p-3 rounded-lg max-w-md ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                      </div>
                    )}

                    {message.type === 'image' && (
                      <div className={`p-3 rounded-lg max-w-md ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                      }`}>
                        <img
                          src={message.mediaUrl}
                          alt={message.mediaName}
                          className="rounded-lg max-w-full h-auto"
                        />
                        <p className="text-xs mt-2 text-gray-500">{message.mediaName}</p>
                      </div>
                    )}

                    {message.type === 'file' && (
                      <div className={`p-3 rounded-lg max-w-md ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                      }`}>
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">📄</span>
                          <div>
                            <p className="text-sm font-medium">{message.mediaName}</p>
                            <p className="text-xs text-gray-500">{message.fileSize}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {message.type === 'link' && (
                      <div className={`p-3 rounded-lg max-w-md ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                      }`}>
                        <div className="border-l-4 border-cyan-500 pl-3">
                          <h4 className="font-semibold text-sm">{message.linkTitle}</h4>
                          <p className="text-xs text-gray-600 mb-2">{message.linkDescription}</p>
                          <a
                            href={message.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-500 hover:text-cyan-400 text-xs"
                          >
                            {message.linkUrl}
                          </a>
                        </div>
                      </div>
                    )}

                    {message.type === 'poll' && (
                      <div className={`p-4 rounded-lg max-w-md ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                      }`}>
                        <h4 className="font-semibold mb-3">{message.pollQuestion}</h4>
                        <div className="space-y-2">
                          {message.pollOptions.map((option) => (
                            <button
                              key={option.id}
                              onClick={() => handleVote(message.id, option.id)}
                              disabled={message.userVote !== null}
                              className={`w-full text-left p-2 rounded transition-colors duration-200 ${
                                message.userVote === option.id
                                  ? 'bg-cyan-500 text-white'
                                  : theme === 'dark'
                                    ? 'bg-gray-600 hover:bg-gray-500 text-white'
                                    : 'bg-white hover:bg-gray-50 text-gray-900'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm">{option.text}</span>
                                <span className="text-xs">{option.votes} votes</span>
                              </div>
                            </button>
                          ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Total votes: {message.pollOptions.reduce((sum, opt) => sum + opt.votes, 0)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className={`p-4 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className={`flex-1 px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                  } border focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    newMessage.trim()
                      ? 'bg-cyan-500 hover:bg-cyan-600 text-white'
                      : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  }`}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
