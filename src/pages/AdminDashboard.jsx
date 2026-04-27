import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getCurrentUser, logoutUser, getAdmissions, saveAdmission, getNotices, saveNotice, deleteNotice, getInquiries, saveInquiry, deleteInquiry, generateId } from '../lib/storage'
import { generateNoticeContent } from '../lib/aiMock'
import './AdminDashboard.css'

// ─── Protected wrapper ────────────────────────
function useAuth() {
  const nav = useNavigate()
  const [inst, setInst] = useState(null)
  useEffect(() => {
    const user = getCurrentUser()
    if (!user) nav('/login')
    else setInst(user)
  }, [nav])
  return inst
}

// ─── Sidebar ──────────────────────────────────
function Sidebar({ active, setActive }) {
  const nav = useNavigate()
  const items = [
    { id: 'overview',   icon: '📊', label: 'Overview' },
    { id: 'admissions', icon: '📋', label: 'Admissions' },
    { id: 'inquiries',  icon: '💬', label: 'Inquiries' },
    { id: 'notices',    icon: '📢', label: 'Notices' },
    { id: 'website',    icon: '🌐', label: 'Website' },
    { id: 'settings',  icon: '⚙️', label: 'Settings' },
  ]
  function logout() { logoutUser(); nav('/') }
  return (
    <aside className="db-sidebar">
      <div className="db-logo">🎓 EduLaunch</div>
      <nav className="db-nav">
        {items.map(it => (
          <button key={it.id} className={`db-nav-item ${active === it.id ? 'active' : ''}`} onClick={() => setActive(it.id)}>
            <span>{it.icon}</span> {it.label}
          </button>
        ))}
      </nav>
      <button className="db-logout" onClick={logout}>🚪 Logout</button>
    </aside>
  )
}

// ─── OVERVIEW ─────────────────────────────────
function Overview({ inst, admissions, notices, inquiries }) {
  const nav = useNavigate()
  const pending = admissions.filter(a => a.status === 'pending')
  const newInq  = inquiries.filter(q => q.status === 'new')
  const stats = [
    { icon: '📋', label: 'Admissions',     value: admissions.length, color: '#6C47FF', bg: 'rgba(108,71,255,0.12)' },
    { icon: '⏳', label: 'Pending Review', value: pending.length,    color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
    { icon: '💬', label: 'New Inquiries',  value: newInq.length,     color: '#3B82F6', bg: 'rgba(59,130,246,0.12)' },
    { icon: '📢', label: 'Active Notices', value: notices.length,    color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  ]
  return (
    <div className="db-content animate-fade-in">
      <div className="db-page-header">
        <div>
          <h2>Welcome back! 👋</h2>
          <p className="text-muted">Here's what's happening at {inst.name}</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => nav(`/${inst.slug}`)}>🔗 View My Website</button>
      </div>

      <div className="db-stats-grid">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: s.bg }}>
              <span style={{ fontSize: '1.4rem' }}>{s.icon}</span>
            </div>
            <div className="stat-body">
              <h3 style={{ color: s.color }}>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Admissions */}
      <div className="db-section">
        <div className="db-section-header">
          <h3>Recent Admissions</h3>
          <span className="text-muted" style={{fontSize:'0.85rem'}}>Showing latest 5</span>
        </div>
        {admissions.length === 0 ? (
          <div className="db-empty">No admission inquiries yet. Share your website link to start receiving applications!</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr>
                <th>Student</th><th>Parent</th><th>Course Interest</th><th>Date</th><th>Status</th>
              </tr></thead>
              <tbody>
                {[...admissions].sort((a,b) => new Date(b.submittedAt)-new Date(a.submittedAt)).slice(0,5).map(a => (
                  <tr key={a.id}>
                    <td><strong>{a.studentName}</strong><br/><span className="text-muted" style={{fontSize:'0.8rem'}}>Age {a.studentAge}</span></td>
                    <td>{a.parentName}<br/><span className="text-muted" style={{fontSize:'0.8rem'}}>{a.parentPhone}</span></td>
                    <td className="text-muted">{a.courseInterest || '—'}</td>
                    <td className="text-muted" style={{fontSize:'0.85rem'}}>{new Date(a.submittedAt).toLocaleDateString()}</td>
                    <td><StatusBadge status={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Notices */}
      <div className="db-section">
        <div className="db-section-header"><h3>Latest Notices</h3></div>
        {notices.slice(0,3).map(n => (
          <div key={n.id} className={`notice-card ${n.category || ''}`}>
            <div className="notice-header">
              <h4>{n.isPinned && '📌 '}{n.title}</h4>
              <span className={`badge ${catBadge(n.category)}`}>{n.category}</span>
            </div>
            <p style={{margin:0, color:'var(--text-muted)', fontSize:'0.88rem'}}>{n.content.slice(0,120)}…</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── ADMISSIONS ───────────────────────────────
function Admissions({ inst, admissions, setAdmissions }) {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? admissions : admissions.filter(a => a.status === filter)

  function updateStatus(id, status) {
    const updated = admissions.map(a => a.id === id ? { ...a, status } : a)
    setAdmissions(updated)
    updated.forEach(a => {
      const all = JSON.parse(localStorage.getItem('edulaunch_admissions') || '[]')
      const idx = all.findIndex(x => x.id === a.id)
      if (idx >= 0) all[idx] = a
      localStorage.setItem('edulaunch_admissions', JSON.stringify(all))
    })
    saveAdmission(updated.find(a => a.id === id))
  }

  return (
    <div className="db-content animate-fade-in">
      <div className="db-page-header">
        <h2>Admission Inquiries</h2>
        <div className="db-filter-tabs">
          {['all','pending','approved','rejected'].map(f => (
            <button key={f} className={`db-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase()+f.slice(1)} {f === 'all' ? `(${admissions.length})` : `(${admissions.filter(a=>a.status===f).length})`}
            </button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="db-empty">No {filter !== 'all' ? filter : ''} inquiries found.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Student</th><th>Parent Contact</th><th>Course</th><th>Message</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {[...filtered].sort((a,b) => new Date(b.submittedAt)-new Date(a.submittedAt)).map(a => (
                <tr key={a.id}>
                  <td><strong>{a.studentName}</strong><br/><span className="text-muted" style={{fontSize:'0.8rem'}}>Age {a.studentAge}</span></td>
                  <td>{a.parentName}<br/><span className="text-muted" style={{fontSize:'0.8rem'}}>📞 {a.parentPhone}</span>{a.parentEmail && <><br/><span className="text-muted" style={{fontSize:'0.78rem'}}>✉️ {a.parentEmail}</span></>}</td>
                  <td className="text-muted" style={{fontSize:'0.88rem'}}>{a.courseInterest || '—'}</td>
                  <td className="text-muted" style={{fontSize:'0.85rem', maxWidth:160}}>{a.message ? a.message.slice(0,80) + (a.message.length > 80 ? '…': '') : '—'}</td>
                  <td className="text-muted" style={{fontSize:'0.82rem'}}>{new Date(a.submittedAt).toLocaleDateString()}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td>
                    <div className="flex gap-1 wrap">
                      {a.status !== 'approved'  && <button className="btn btn-sm btn-success" onClick={() => updateStatus(a.id, 'approved')}>Approve</button>}
                      {a.status !== 'rejected'  && <button className="btn btn-sm btn-danger"  onClick={() => updateStatus(a.id, 'rejected')}>Reject</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ─── NOTICES ──────────────────────────────────
function Notices({ inst, notices, setNotices }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title:'', content:'', category:'general', isPinned: false })
  const [aiLoading, setAiLoading] = useState(false)

  function handle(e) {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm(f => ({...f, [e.target.name]: val}))
  }

  async function aiGenerate() {
    if (!form.category) return
    setAiLoading(true)
    const content = await generateNoticeContent(form.category)
    setForm(f => ({...f, content}))
    setAiLoading(false)
  }

  function save(e) {
    e.preventDefault()
    const notice = { id: generateId(), institutionId: inst.id, ...form, publishedAt: new Date().toISOString() }
    saveNotice(notice)
    setNotices([notice, ...notices])
    setForm({ title:'', content:'', category:'general', isPinned:false })
    setShowForm(false)
  }

  function del(id) {
    deleteNotice(id)
    setNotices(notices.filter(n => n.id !== id))
  }

  function togglePin(notice) {
    const updated = {...notice, isPinned: !notice.isPinned}
    saveNotice(updated)
    setNotices(notices.map(n => n.id === notice.id ? updated : n))
  }

  return (
    <div className="db-content animate-fade-in">
      <div className="db-page-header">
        <h2>Notice Board</h2>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Notice'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-3 animate-slide-up">
          <h3>Create New Notice</h3>
          <form onSubmit={save}>
            <div className="grid-2">
              <div className="form-group">
                <label>Title *</label>
                <input className="form-control" name="title" placeholder="Notice title…" value={form.title} onChange={handle} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select className="form-control" name="category" value={form.category} onChange={handle}>
                  <option value="general">📣 General</option>
                  <option value="exam">📝 Exam</option>
                  <option value="holiday">🏖 Holiday</option>
                  <option value="fee">💰 Fee</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <div className="flex-between mb-1">
                <label style={{margin:0}}>Content *</label>
                <button type="button" className="btn btn-sm btn-ghost" disabled={aiLoading} onClick={aiGenerate}>
                  {aiLoading ? '⟳ Generating…' : '🤖 AI Generate'}
                </button>
              </div>
              <textarea className="form-control" name="content" rows={4} placeholder="Notice content…" value={form.content} onChange={handle} required />
            </div>
            <label className="db-check-label">
              <input type="checkbox" name="isPinned" checked={form.isPinned} onChange={handle} />
              📌 Pin this notice to the top
            </label>
            <button type="submit" className="btn btn-primary mt-2">Publish Notice</button>
          </form>
        </div>
      )}

      <div>
        {notices.length === 0 && <div className="db-empty">No notices yet. Add your first notice!</div>}
        {[...notices].sort((a,b) => (b.isPinned?1:0)-(a.isPinned?1:0)).map(n => (
          <div key={n.id} className={`notice-card ${n.isPinned?'pinned':''} ${n.category||''}`}>
            <div className="notice-header">
              <div style={{flex:1}}>
                <h4>{n.isPinned && '📌 '}{n.title}</h4>
                <p style={{margin:'0.3rem 0 0',color:'var(--text-muted)',fontSize:'0.9rem'}}>{n.content}</p>
              </div>
              <span className={`badge ${catBadge(n.category)}`}>{n.category}</span>
            </div>
            <div className="notice-meta flex-between mt-2">
              <span>{new Date(n.publishedAt).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</span>
              <div className="flex gap-1">
                <button className="btn btn-sm btn-ghost" onClick={() => togglePin(n)}>{n.isPinned ? 'Unpin' : '📌 Pin'}</button>
                <button className="btn btn-sm btn-danger" onClick={() => del(n.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── INQUIRIES ────────────────────────────────
function Inquiries({ inst, inquiries, setInquiries }) {
  const [filter, setFilter] = useState('all')
  const [replyId, setReplyId] = useState(null)
  const [replyText, setReplyText] = useState('')
  const filtered = filter === 'all' ? inquiries : inquiries.filter(q => q.status === filter)

  function sendReply(id) {
    const updated = { ...inquiries.find(q => q.id === id), status: 'replied', reply: replyText }
    saveInquiry(updated)
    setInquiries(inquiries.map(q => q.id === id ? updated : q))
    setReplyId(null); setReplyText('')
  }
  function del(id) {
    deleteInquiry(id)
    setInquiries(inquiries.filter(q => q.id !== id))
  }

  const typeBadge = { 'course-info':'badge-primary', 'fee-info':'badge-warning', 'callback':'badge-info', 'general':'badge-primary' }

  return (
    <div className="db-content animate-fade-in">
      <div className="db-page-header">
        <h2>Parent & Student Inquiries</h2>
        <div className="db-filter-tabs">
          {['all','new','replied'].map(f => (
            <button key={f} className={`db-tab ${filter===f?'active':''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase()+f.slice(1)} ({f==='all' ? inquiries.length : inquiries.filter(q=>q.status===f).length})
            </button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="db-empty">No {filter !== 'all' ? filter : ''} inquiries found.</div>
      ) : (
        <div className="db-inquiry-list">
          {[...filtered].sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt)).map(q => (
            <div key={q.id} className={`db-inquiry-card ${q.status}`}>
              <div className="db-inquiry-header">
                <div>
                  <strong>{q.name}</strong>
                  <span className="text-muted" style={{fontSize:'0.82rem',marginLeft:'0.5rem'}}>📞 {q.phone}</span>
                  {q.email && <span className="text-muted" style={{fontSize:'0.8rem',marginLeft:'0.5rem'}}>✉️ {q.email}</span>}
                </div>
                <div className="flex gap-1 align-center">
                  <span className={`badge ${typeBadge[q.type]||'badge-primary'}`}>{q.type}</span>
                  <span className={`badge ${q.status==='new'?'badge-warning':'badge-success'}`}>{q.status}</span>
                </div>
              </div>
              <div className="db-inquiry-subject">{q.subject}</div>
              <p className="text-muted" style={{fontSize:'0.9rem',margin:'0.4rem 0'}}>{q.message}</p>
              {q.reply && (
                <div className="db-inquiry-reply">
                  <strong>Your Reply:</strong> {q.reply}
                </div>
              )}
              {replyId === q.id ? (
                <div className="mt-2">
                  <textarea className="form-control" rows={3} placeholder="Type your reply…" value={replyText} onChange={e => setReplyText(e.target.value)} />
                  <div className="flex gap-1 mt-1">
                    <button className="btn btn-sm btn-primary" onClick={() => sendReply(q.id)}>Send Reply</button>
                    <button className="btn btn-sm btn-ghost" onClick={() => setReplyId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-1 mt-2">
                  {q.status === 'new' && <button className="btn btn-sm btn-primary" onClick={() => {setReplyId(q.id); setReplyText('')}}>Reply</button>}
                  <button className="btn btn-sm btn-danger" onClick={() => del(q.id)}>Delete</button>
                </div>
              )}
              <div className="notice-meta">{new Date(q.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── MY WEBSITE ───────────────────────────────
function MyWebsite({ inst }) {
  const nav = useNavigate()
  const link = `${window.location.origin}/${inst.slug}`
  const [copied, setCopied] = useState(false)
  function copy() {
    navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="db-content animate-fade-in">
      <div className="db-page-header"><h2>My Website</h2></div>
      <div className="card text-center" style={{padding:'3rem'}}>
        <div style={{fontSize:'3.5rem', marginBottom:'1rem'}}>🌐</div>
        <h3>{inst.name}</h3>
        <p className="text-muted">Your professional school website is live!</p>
        <div className="db-url-box">
          <span>{link}</span>
          <button className="btn btn-sm btn-primary" onClick={copy}>{copied ? '✅ Copied!' : '📋 Copy'}</button>
        </div>
        <div className="flex-center gap-2 mt-3">
          <button className="btn btn-primary" onClick={() => nav(`/${inst.slug}`)}>🔗 Visit Website</button>
          <button className="btn btn-outline" onClick={() => nav(`/${inst.slug}/admission`)}>📝 View Admission Form</button>
          <button className="btn btn-outline" onClick={() => nav(`/${inst.slug}/notices`)}>📢 View Notice Board</button>
        </div>
      </div>
      <div className="grid-3 mt-3">
        {[
          { icon:'🏠', label:'Home Page',    link:`/${inst.slug}` },
          { icon:'📚', label:'Courses Page', link:`/${inst.slug}/courses` },
          { icon:'👨‍🏫', label:'Faculty Page',  link:`/${inst.slug}/faculty` },
          { icon:'📝', label:'Admissions',   link:`/${inst.slug}/admission` },
          { icon:'📢', label:'Notice Board', link:`/${inst.slug}/notices` },
          { icon:'📞', label:'Contact Page', link:`/${inst.slug}/contact` },
        ].map(p => (
          <button key={p.label} className="card card-hover" style={{cursor:'pointer', textAlign:'center'}} onClick={() => nav(p.link)}>
            <div style={{fontSize:'2rem'}}>{p.icon}</div>
            <div style={{fontSize:'0.9rem', marginTop:'0.5rem'}}>{p.label}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── SETTINGS ─────────────────────────────────
function Settings({ inst }) {
  return (
    <div className="db-content animate-fade-in">
      <div className="db-page-header"><h2>Institution Settings</h2></div>
      <div className="card">
        <h3>Institution Details</h3>
        <div className="grid-2">
          {[
            ['Name',     inst.name],
            ['City',     inst.city],
            ['State',    inst.state],
            ['Phone',    inst.phone],
            ['Email',    inst.email],
            ['Timings',  inst.timings],
            ['Theme',    inst.theme],
            ['Language', inst.language === 'en' ? 'English' : inst.language === 'kn' ? 'Kannada' : 'Hindi'],
          ].map(([k,v]) => (
            <div key={k} className="form-group">
              <label>{k}</label>
              <div className="form-control" style={{color:'var(--text-muted)', cursor:'default'}}>{v || '—'}</div>
            </div>
          ))}
        </div>
        <div className="alert alert-info mt-2">
          <span>ℹ️</span> <span>To update your institution details, register a new account. Full editing will be available in the next version.</span>
        </div>
      </div>
      <div className="card mt-3">
        <h3>Admin Credentials</h3>
        <div className="form-group">
          <label>Admin Email</label>
          <div className="form-control" style={{color:'var(--text-muted)'}}>{inst.ownerEmail}</div>
        </div>
        <div className="form-group">
          <label>Password</label>
          <div className="form-control" style={{color:'var(--text-muted)'}}>••••••••</div>
        </div>
      </div>
    </div>
  )
}

// ─── HELPERS ──────────────────────────────────
function StatusBadge({ status }) {
  const map = { pending: 'badge-warning', approved: 'badge-success', rejected: 'badge-danger' }
  return <span className={`badge ${map[status]}`}>{status}</span>
}
function catBadge(cat) {
  return { exam:'badge-info', holiday:'badge-success', fee:'badge-warning', general:'badge-primary' }[cat] || 'badge-primary'
}

// ─── MAIN DASHBOARD ───────────────────────────
export default function AdminDashboard() {
  const inst = useAuth()
  const nav  = useNavigate()
  const [active, setActive] = useState('overview')
  const [admissions, setAdmissions] = useState([])
  const [notices, setNotices] = useState([])
  const [inquiries, setInquiries] = useState([])

  useEffect(() => {
    if (inst) {
      setAdmissions(getAdmissions(inst.id))
      setNotices(getNotices(inst.id))
      setInquiries(getInquiries(inst.id))
    }
  }, [inst])

  if (!inst) return (
    <div className="flex-center" style={{minHeight:'100vh', gap:'1rem', flexDirection:'column'}}>
      <div className="spinner" />
      <p className="text-muted">Loading dashboard…</p>
    </div>
  )

  const panels = { overview: Overview, admissions: Admissions, inquiries: Inquiries, notices: Notices, website: MyWebsite, settings: Settings }
  const Panel = panels[active]

  return (
    <div className="dashboard">
      <Sidebar active={active} setActive={setActive} />
      <div className="db-main">
        {/* Top bar */}
        <div className="db-topbar">
          <div className="db-topbar-left">
            <span className="db-inst-name">🏫 {inst.name}</span>
            <span className="badge badge-success" style={{marginLeft:'0.5rem'}}>Live</span>
          </div>
          <button className="btn btn-sm btn-accent" onClick={() => nav(`/${inst.slug}`)}>🔗 View Website</button>
        </div>
        <Panel inst={inst} admissions={admissions} setAdmissions={setAdmissions} inquiries={inquiries} setInquiries={setInquiries} notices={notices} setNotices={setNotices} />
      </div>
    </div>
  )
}
