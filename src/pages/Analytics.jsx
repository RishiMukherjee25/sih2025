import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts'

const analyticsData = {
  monthlyActivity: [
    { month: 'Jan', submissions: 45, approvals: 38, rejections: 7 },
    { month: 'Feb', submissions: 52, approvals: 44, rejections: 8 },
    { month: 'Mar', submissions: 48, approvals: 41, rejections: 7 },
    { month: 'Apr', submissions: 61, approvals: 52, rejections: 9 },
    { month: 'May', submissions: 55, approvals: 47, rejections: 8 },
    { month: 'Jun', submissions: 67, approvals: 58, rejections: 9 },
  ],
  categoryDistribution: [
    { name: 'CSE', value: 35, color: '#10B981' },
    { name: 'CSDS', value: 25, color: '#3B82F6' },
    { name: 'AIML', value: 20, color: '#8B5CF6' },
    { name: 'IT', value: 15, color: '#F59E0B' },
    { name: 'CSCS', value: 5, color: '#EF4444' },
  ],
  studentPerformance: [
    { name: 'krishan Kumar', activities: 12, avgGrade: 92 },
    { name: 'Rahul Kumar', activities: 8, avgGrade: 88 },
    { name: 'Saurav Raj', activities: 15, avgGrade: 75 },
    { name: 'Sayan Pradhan', activities: 10, avgGrade: 90 },
    { name: 'Tanya Sreaya', activities: 6, avgGrade: 85 },
  ],
  approvalTrends: [
    { date: '2024-01', approved: 38, pending: 12, rejected: 7 },
    { date: '2024-02', approved: 44, pending: 15, rejected: 8 },
    { date: '2024-03', approved: 41, pending: 18, rejected: 7 },
    { date: '2024-04', approved: 52, pending: 22, rejected: 9 },
    { date: '2024-05', approved: 47, pending: 19, rejected: 8 },
    { date: '2024-06', approved: 58, pending: 25, rejected: 9 },
  ]
}

const chartVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('6months')
  const [selectedMetric, setSelectedMetric] = useState('all')

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Analytics & Reporting</h1>
      <p className="mb-8 text-gray-400">Comprehensive insights into student activities and performance metrics.</p>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-4">
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="1month">Last Month</option>
          <option value="3months">Last 3 Months</option>
          <option value="6months">Last 6 Months</option>
          <option value="1year">Last Year</option>
        </select>
        <select
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e.target.value)}
          className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="all">All Metrics</option>
          <option value="submissions">Submissions</option>
          <option value="approvals">Approvals</option>
          <option value="performance">Performance</option>
        </select>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Total Submissions', value: '328', change: '+12%', color: 'text-blue-400' },
          { title: 'Approval Rate', value: '87%', change: '+5%', color: 'text-green-400' },
          { title: 'Active Students', value: '156', change: '+8%', color: 'text-cyan-400' },
          { title: 'Avg. Processing Time', value: '2.3 days', change: '-15%', color: 'text-purple-400' },
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            className="bg-gray-800 rounded-lg p-6 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3 className="text-sm font-medium text-gray-400 mb-2">{metric.title}</h3>
            <div className="flex items-center justify-between">
              <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
              <span className="text-sm text-green-400">{metric.change}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Monthly Activity Chart */}
        <motion.div
          className="bg-gray-800 rounded-lg p-6 shadow-lg"
          variants={chartVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-xl font-semibold text-white mb-4">Monthly Activity Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analyticsData.monthlyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Area type="monotone" dataKey="submissions" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
              <Area type="monotone" dataKey="approvals" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
              <Area type="monotone" dataKey="approvals" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
              <Area type="monotone" dataKey="rejections" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          className="bg-gray-800 rounded-lg p-6 shadow-lg"
          variants={chartVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Activity Categories</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.categoryDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analyticsData.categoryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Student Performance */}
        <motion.div
          className="bg-gray-800 rounded-lg p-6 shadow-lg"
          variants={chartVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Top Performing Students</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.studentPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Bar dataKey="activities" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Approval Trends */}
        <motion.div
          className="bg-gray-800 rounded-lg p-6 shadow-lg"
          variants={chartVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Approval Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.approvalTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="approved" stroke="#10B981" strokeWidth={2} />
              <Line type="monotone" dataKey="pending" stroke="#F59E0B" strokeWidth={2} />
              <Line type="monotone" dataKey="rejected" stroke="#EF4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Export Options */}
      <motion.div
        className="bg-gray-800 rounded-lg p-6 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h2 className="text-xl font-semibold text-white mb-4">Export Reports</h2>
        <div className="flex flex-wrap gap-4">
          <motion.button
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-md font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            📊 Export PDF Report
          </motion.button>
          <motion.button
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-md font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            📈 Export Excel Data
          </motion.button>
          <motion.button
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-md font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            📧 Schedule Email Report
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
