import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './GeneratePage.css'

const steps = [
  { icon: '📋', label: 'Collecting institution details...' },
  { icon: '🤖', label: 'AI generating About Us content...' },
  { icon: '💡', label: 'Creating your tagline...' },
  { icon: '🎨', label: 'Applying your selected theme...' },
  { icon: '📄', label: 'Building Home page...' },
  { icon: '🏫', label: 'Setting up Courses page...' },
  { icon: '👨‍🏫', label: 'Adding Faculty profiles...' },
  { icon: '📝', label: 'Configuring Admission form...' },
  { icon: '📢', label: 'Initialising Notice Board...' },
  { icon: '💬', label: 'Training AI chatbot...' },
  { icon: '✅', label: 'Website is ready!' },
]

export default function GeneratePage() {
  const nav = useNavigate()
  const loc = useLocation()
  const slug = loc.state?.slug || 'vidyashree-tuition'
  const [currentStep, setCurrentStep] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      i++
      setCurrentStep(i)
      if (i >= steps.length - 1) {
        clearInterval(timer)
        setTimeout(() => setDone(true), 600)
        setTimeout(() => nav(`/${slug}`), 2500)
      }
    }, 400)
    return () => clearInterval(timer)
  }, [slug, nav])

  return (
    <div className="generate-page">
      <div className="gen-bg">
        <div className="gen-orb orb-1" />
        <div className="gen-orb orb-2" />
        <div className="gen-grid" />
      </div>
      <div className="gen-card animate-fade-in">
        <div className="gen-logo">🎓 EduLaunch</div>

        {!done ? (
          <>
            <div className="gen-icon animate-float">🤖</div>
            <h2>AI is Building Your Website</h2>
            <p className="text-muted">Our AI is generating a complete professional website for your institution. This takes just a few seconds…</p>

            <div className="gen-steps">
              {steps.slice(0, currentStep + 1).map((s, i) => (
                <div key={i} className={`gen-step ${i === currentStep ? 'active' : 'done'}`}>
                  <span className="gen-step-icon">{i === currentStep ? '⟳' : '✓'}</span>
                  <span>{s.icon} {s.label}</span>
                </div>
              ))}
            </div>

            <div className="gen-progress">
              <div className="gen-progress-bar" style={{ width: `${Math.round((currentStep / (steps.length - 1)) * 100)}%` }} />
            </div>
            <p className="gen-pct text-muted">{Math.round((currentStep / (steps.length - 1)) * 100)}% complete</p>
          </>
        ) : (
          <div className="gen-success animate-slide-up">
            <div className="gen-success-icon">🎉</div>
            <h2>Your Website is Live!</h2>
            <p className="text-muted">Redirecting you to your new school website…</p>
            <div className="gen-url">
              <span>🔗 edulaunch.app/{slug}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
