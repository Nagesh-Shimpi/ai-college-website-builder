import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { seedDemoData } from './lib/storage.js'

// Clear demo data so new fields (branches, successStories, inquiries) are picked up
localStorage.removeItem('edulaunch_institutions')
localStorage.removeItem('edulaunch_notices')
localStorage.removeItem('edulaunch_admissions')
localStorage.removeItem('edulaunch_inquiries')
seedDemoData()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
