import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../lib/storage'
import './AuthPages.css'

export default function LoginPage() {
  const nav = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handle(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  async function submit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    await delay(600)
    const inst = loginUser(form.email, form.password)
    if (inst) {
      nav('/dashboard')
    } else {
      setError('Invalid email or password.')
    }
    setLoading(false)
  }

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb orb-1" />
        <div className="auth-orb orb-2" />
      </div>
      <div className="auth-card glass-card animate-slide-up">
        <Link to="/" className="auth-back">← Back to Home</Link>
        <div className="auth-logo">🎓 EduLaunch</div>
        <h2>Admin Login</h2>
        <p className="text-muted">Sign in to manage your institution</p>

        <div className="demo-hint alert alert-info mt-2 mb-2">
          <span>🔑</span>
          <span><strong>Demo access:</strong><br />You can sign in with any valid email and password!</span>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" type="email" name="email" placeholder="admin@yourschool.edu" value={form.email} onChange={handle} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" type="password" name="password" placeholder="Your password" value={form.password} onChange={handle} required />
          </div>
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? <><span className="spinner spinner-sm" /> Signing in...</> : 'Sign In to Dashboard'}
          </button>
        </form>

        <p className="text-center text-muted mt-3" style={{fontSize:'0.9rem'}}>
          Don't have an account?{' '}
          <Link to="/register">Register your institution →</Link>
        </p>
      </div>
    </div>
  )
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)) }
