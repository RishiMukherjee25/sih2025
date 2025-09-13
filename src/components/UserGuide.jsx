import React from 'react'
import userG from '../../Pics/UserG.png'
export default function UserGuide() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center">User Guide</h2>
      <img src={userG}
      alt="User Guide" 
      className="w-full h-auto rounded-md shadow-md"
      />

    </div>
  )
}
