import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import DashboardStudent from './pages/DashboardStudent'
import DashboardFaculty from './pages/DashboardFaculty'
import DashboardAdmin from './pages/DashboardAdmin'
import './index.css'

// Performance monitoring callback
const onRenderCallback = (
  id, // the "id" prop of the Profiler tree that has just committed
  phase, // either "mount" (if the tree just mounted) or "update" (if it re-rendered)
  actualDuration, // time spent rendering the committed update
  baseDuration, // estimated time to render the entire subtree without memoization
  startTime, // when React began rendering this update
  commitTime, // when React committed this update
  interactions // the Set of interactions belonging to this update
) => {
  if (actualDuration > 16.67) { // More than one frame at 60fps
    console.warn(`Performance: ${id} took ${actualDuration}ms to render`)
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <React.Profiler id="App" onRender={onRenderCallback}>
        <Routes>
          <Route path="/*" element={<App />} />
          <Route path="/dashboard-student" element={<DashboardStudent />} />
          <Route path="/dashboard-faculty" element={<DashboardFaculty />} />
          <Route path="/dashboard-admin" element={<DashboardAdmin />} />
        </Routes>
      </React.Profiler>
    </BrowserRouter>
  </React.StrictMode>
)
