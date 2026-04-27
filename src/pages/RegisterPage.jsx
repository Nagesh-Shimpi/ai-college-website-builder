import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { saveInstitution, generateId, generateSlug } from '../lib/storage'
import { generateAboutText, generateTagline } from '../lib/aiMock'
import './RegisterPage.css'
import './AuthPages.css'

const STEPS = ['Institution Details', 'Courses & Timings', 'Faculty & Theme']

const THEMES = [
  { id: 'modern',   label: 'Modern Dark',  color: '#6C47FF' },
  { id: 'classic',  label: 'Classic Blue', color: '#2563EB' },
  { id: 'vibrant',  label: 'Vibrant Green',color: '#10B981' },
]

const LANGUAGES = [
  { id: 'en', label: '🇬🇧 English' },
  { id: 'kn', label: '🇮🇳 Kannada' },
  { id: 'hi', label: '🇮🇳 Hindi' },
]

function blankCourse() { return { id: generateId(), name: '', fee: '', duration: '', timings: '', description: '' } }
function blankFaculty() { return { id: generateId(), name: '', subject: '', qualification: '', experience: '', designation: '' } }

export default function RegisterPage() {
  const nav = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)

  const [info, setInfo] = useState({
    name: '', address: '', city: '', state: '', phone: '', email: '',
    timings: 'Mon–Sat: 7:00 AM – 8:00 PM', ownerEmail: '', ownerPassword: '',
    language: 'en', theme: 'modern',
  })
  const [courses, setCourses] = useState([blankCourse()])
  const [faculty, setFaculty] = useState([blankFaculty()])

  function handleInfo(e) { setInfo(f => ({ ...f, [e.target.name]: e.target.value })) }

  function updateCourse(id, key, val) {
    setCourses(cs => cs.map(c => c.id === id ? { ...c, [key]: val } : c))
  }
  function updateFaculty(id, key, val) {
    setFaculty(fs => fs.map(f => f.id === id ? { ...f, [key]: val } : f))
  }

  async function finish() {
    setLoading(true)
    const [about, tagline] = await Promise.all([
      generateAboutText({ name: info.name, city: info.city, state: info.state, courses: courses.map(c => c.name), language: info.language }),
      generateTagline(),
    ])
    const institution = {
      id: generateId(),
      slug: generateSlug(info.name),
      ...info,
      about,
      tagline,
      courses: courses.filter(c => c.name),
      faculty: faculty.filter(f => f.name),
      testimonials: [],
      galleryImages: [],
      createdAt: new Date().toISOString(),
    }
    saveInstitution(institution)
    localStorage.setItem('edulaunch_current_user', JSON.stringify({ institutionId: institution.id }))
    nav('/generate', { state: { slug: institution.slug } })
  }

  return (
    <div className="auth-page register-page">
      <div className="auth-bg">
        <div className="auth-orb orb-1" /><div className="auth-orb orb-2" />
      </div>
      <div className="register-card glass-card animate-fade-in">
        <Link to="/" className="auth-back">← Back to Home</Link>
        <div className="auth-logo">🎓 EduLaunch</div>
        <h2>Register Your Institution</h2>
        <p className="text-muted mb-3">Fill in your details and we'll generate your website automatically</p>

        {/* Step Wizard */}
        <div className="step-wizard">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <div className={`step-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <div className="step-num">{i < step ? '✓' : i + 1}</div>
                <span className="step-label">{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* STEP 0 */}
        {step === 0 && (
          <div className="animate-fade-in">
            <div className="grid-2">
              <div className="form-group">
                <label>Institution Name *</label>
                <input className="form-control" name="name" placeholder="e.g. Vidyashree Tuition Centre" value={info.name} onChange={handleInfo} required />
              </div>
              <div className="form-group">
                <label>City *</label>
                <input className="form-control" name="city" placeholder="e.g. Mysuru" value={info.city} onChange={handleInfo} required />
              </div>
              <div className="form-group">
                <label>State *</label>
                <input className="form-control" name="state" placeholder="e.g. Karnataka" value={info.state} onChange={handleInfo} />
              </div>
              <div className="form-group">
                <label>Contact Phone *</label>
                <input className="form-control" name="phone" placeholder="9876543210" value={info.phone} onChange={handleInfo} />
              </div>
            </div>
            <div className="form-group">
              <label>Address</label>
              <input className="form-control" name="address" placeholder="Street, Area" value={info.address} onChange={handleInfo} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input className="form-control" name="email" type="email" placeholder="info@yourschool.edu" value={info.email} onChange={handleInfo} />
            </div>
            <div className="form-group">
              <label>Centre Timings</label>
              <input className="form-control" name="timings" placeholder="Mon–Sat: 7:00 AM – 8:00 PM" value={info.timings} onChange={handleInfo} />
            </div>
            <hr className="divider" />
            <div className="grid-2">
              <div className="form-group">
                <label>Admin Email (for login) *</label>
                <input className="form-control" name="ownerEmail" type="email" placeholder="admin@yourschool.edu" value={info.ownerEmail} onChange={handleInfo} required />
              </div>
              <div className="form-group">
                <label>Admin Password *</label>
                <input className="form-control" name="ownerPassword" type="password" placeholder="Set a password" value={info.ownerPassword} onChange={handleInfo} required />
              </div>
            </div>
            <div className="form-group">
              <label>Website Language</label>
              <div className="lang-options">
                {LANGUAGES.map(l => (
                  <label key={l.id} className={`lang-option ${info.language === l.id ? 'active' : ''}`}>
                    <input type="radio" name="language" value={l.id} checked={info.language === l.id} onChange={handleInfo} hidden />
                    {l.label}
                  </label>
                ))}
              </div>
            </div>
            <button className="btn btn-primary w-full" disabled={!info.name || !info.city || !info.ownerEmail || !info.ownerPassword} onClick={() => setStep(1)}>
              Next: Add Courses →
            </button>
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div className="animate-fade-in">
            <p className="text-muted mb-3">Add the courses/batches offered at your institution.</p>
            {courses.map((c, i) => (
              <div key={c.id} className="item-block">
                <div className="item-block-header">
                  <strong>Course {i + 1}</strong>
                  {courses.length > 1 && (
                    <button className="btn btn-sm btn-danger" onClick={() => setCourses(cs => cs.filter(x => x.id !== c.id))}>Remove</button>
                  )}
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Course Name *</label>
                    <input className="form-control" placeholder="e.g. Mathematics (Class 8–10)" value={c.name} onChange={e => updateCourse(c.id, 'name', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Monthly Fee (₹)</label>
                    <input className="form-control" placeholder="1500" type="number" value={c.fee} onChange={e => updateCourse(c.id, 'fee', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Duration</label>
                    <input className="form-control" placeholder="12 months" value={c.duration} onChange={e => updateCourse(c.id, 'duration', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Batch Timings</label>
                    <input className="form-control" placeholder="8 AM – 9 AM" value={c.timings} onChange={e => updateCourse(c.id, 'timings', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Short Description</label>
                  <textarea className="form-control" rows={2} placeholder="Brief description of the course..." value={c.description} onChange={e => updateCourse(c.id, 'description', e.target.value)} />
                </div>
              </div>
            ))}
            <button className="btn btn-outline w-full mb-3" onClick={() => setCourses(cs => [...cs, blankCourse()])}>
              + Add Another Course
            </button>
            <div className="flex gap-2">
              <button className="btn btn-outline" onClick={() => setStep(0)}>← Back</button>
              <button className="btn btn-primary flex-1" onClick={() => setStep(2)}>Next: Faculty & Theme →</button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="animate-fade-in">
            <p className="text-muted mb-3">Add your faculty members and choose a website theme.</p>
            {faculty.map((f, i) => (
              <div key={f.id} className="item-block">
                <div className="item-block-header">
                  <strong>Faculty Member {i + 1}</strong>
                  {faculty.length > 1 && (
                    <button className="btn btn-sm btn-danger" onClick={() => setFaculty(fs => fs.filter(x => x.id !== f.id))}>Remove</button>
                  )}
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input className="form-control" placeholder="e.g. Dr. Suresh Kumar" value={f.name} onChange={e => updateFaculty(f.id, 'name', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input className="form-control" placeholder="Mathematics" value={f.subject} onChange={e => updateFaculty(f.id, 'subject', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Qualification</label>
                    <input className="form-control" placeholder="M.Sc, B.Ed" value={f.qualification} onChange={e => updateFaculty(f.id, 'qualification', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Experience</label>
                    <input className="form-control" placeholder="10 Years" value={f.experience} onChange={e => updateFaculty(f.id, 'experience', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-outline w-full mb-3" onClick={() => setFaculty(fs => [...fs, blankFaculty()])}>
              + Add Another Faculty Member
            </button>

            <div className="form-group">
              <label>Website Theme</label>
              <div className="theme-options">
                {THEMES.map(t => (
                  <label key={t.id} className={`theme-option ${info.theme === t.id ? 'active' : ''}`} style={{ '--tc': t.color }}>
                    <input type="radio" name="theme" value={t.id} checked={info.theme === t.id} onChange={handleInfo} hidden />
                    <span className="theme-dot" style={{ background: t.color }} />
                    {t.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-2 mt-2">
              <button className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary flex-1" disabled={loading} onClick={finish}>
                {loading ? <><span className="spinner spinner-sm" /> AI is generating your website...</> : '🚀 Generate My Website with AI'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

