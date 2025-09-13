import React from 'react'

const tips = [
  "Use the dashboard to quickly access your activities and progress.",
  "Regularly update your profile to keep your information current.",
  "Check the recommendations section for courses and workshops tailored to you.",
  "Use the chat feature to connect with mentors and peers.",
  "Keep track of upcoming events and deadlines to stay organized."
]

export default function TipsAndTricks() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center">Tips and Tricks</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
        {tips.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </div>
  )
}
