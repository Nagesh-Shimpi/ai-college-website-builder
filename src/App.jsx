import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import GeneratePage from './pages/GeneratePage'
import AdminDashboard from './pages/AdminDashboard'
import GeneratedSite from './pages/GeneratedSite'

export default function App() {
  return (
    <BrowserRouter basename="/ai-college-website-builder/">
      <Routes>
        <Route path="/"            element={<LandingPage />} />
        <Route path="/login"       element={<LoginPage />} />
        <Route path="/register"    element={<RegisterPage />} />
        <Route path="/generate"    element={<GeneratePage />} />
        <Route path="/dashboard"   element={<AdminDashboard />} />
        <Route path="/:slug/*"     element={<GeneratedSite />} />
      </Routes>
    </BrowserRouter>
  )
}
