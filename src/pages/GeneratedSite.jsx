import { useState, useEffect } from 'react'
import { useParams, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { getInstitutionBySlug, saveAdmission, saveInquiry, generateId } from '../lib/storage'
import { generateChatbotResponse } from '../lib/aiMock'
import './GeneratedSite.css'

/* ─── TOP STRIP ─────────────────────────────────────── */
function TopStrip({ inst }) {
  return (
    <div className="inst-topstrip">
      <div className="inst-topstrip-inner">
        <span>📞 {inst.phone}{inst.email ? ` · ✉️ ${inst.email}` : ''}</span>
        <div className="inst-top-links">
          <span>🕐 {inst.timings}</span>
          <span>📍 {inst.city}, {inst.state}</span>
        </div>
      </div>
    </div>
  )
}

/* ─── NAVBAR ─────────────────────────────────────────── */
function SchoolNav({ inst }) {
  const loc  = useLocation()
  const base = `/${inst.slug}`
  const links = [
    { to: base,                  label: 'Home' },
    { to: `${base}/about`,       label: 'About Us' },
    { to: `${base}/courses`,     label: 'Programs' },
    { to: `${base}/fees`,        label: 'Fee Structure' },
    { to: `${base}/faculty`,     label: 'Faculty' },
    { to: `${base}/gallery`,     label: 'Gallery' },
    { to: `${base}/notices`,     label: 'Notices' },
    { to: `${base}/success`,     label: 'Achievements' },
    { to: `${base}/branches`,    label: 'Branches' },
    { to: `${base}/parent-info`, label: 'Parents' },
    { to: `${base}/contact`,     label: 'Contact' },
  ]
  const [open, setOpen] = useState(false)

  return (
    <nav className="school-nav">
      {/* Row 1 — Logo + College Name */}
      <div className="inst-nav-header">
        {inst.logo ? (
          <img
            src={inst.logo}
            alt={`${inst.name} logo`}
            style={{ height:60, width:'auto', objectFit:'contain', flexShrink:0 }}
          />
        ) : (
          <div className="inst-crest">🏛️</div>
        )}
        <div className="inst-nav-title">
          {inst.nameKannada && (
            <div style={{ fontFamily:'Noto Sans Kannada, sans-serif', fontSize:'0.8rem', color:'var(--inst-muted)', marginBottom:'0.1rem' }}>
              {inst.nameKannada}
            </div>
          )}
          <div className="inst-nav-name">{inst.name}</div>
          <div className="inst-nav-tagline">{inst.tagline}</div>
          {inst.accreditation && (
            <div className="inst-nav-accred">{inst.accreditation}</div>
          )}
        </div>
        <div className="inst-nav-actions">
          <Link to={`${base}/inquiry`}  className="inst-btn-primary">Inquire</Link>
          <Link to={`${base}/admission`} className="inst-btn-gold">Apply Now</Link>
        </div>
        <button className="school-hamburger" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
      {/* Row 2 — Nav Links */}
      <div className={`inst-nav-links-bar ${open ? 'open' : ''}`}>
        {links.map(l => (
          <Link
            key={l.to} to={l.to}
            className={loc.pathname === l.to ? 'active' : ''}
            onClick={() => setOpen(false)}
          >{l.label}</Link>
        ))}
      </div>
    </nav>
  )
}

/* ─── CHATBOT ────────────────────────────────────────── */
function Chatbot({ inst }) {
  const [open, setOpen]   = useState(false)
  const [msgs, setMsgs]   = useState([
    { from: 'bot', text: `Welcome to ${inst.name}! I'm your AI admission assistant. How can I help you today?` }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function send(e) {
    e.preventDefault()
    if (!input.trim()) return
    const userMsg = input; setInput('')
    setMsgs(m => [...m, { from: 'user', text: userMsg }])
    setLoading(true)
    const reply = await generateChatbotResponse(userMsg, inst)
    setMsgs(m => [...m, { from: 'bot', text: reply }])
    setLoading(false)
  }

  const quickQ = ['What are the fee details?', 'How to apply for admission?', 'What courses do you offer?']

  return (
    <>
      <button className="chatbot-fab" onClick={() => setOpen(!open)} style={{position:'fixed'}}>
        {open ? '✕' : '🤖'}
        {!open && <span className="chatbot-fab-badge">AI</span>}
      </button>
      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <div className="chatbot-title">🤖 AI Admission Assistant</div>
              <div className="chatbot-sub">{inst.name}</div>
            </div>
            <button className="chatbot-close" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="chatbot-msgs">
            {msgs.map((m, i) => (
              <div key={i} className={`chatbot-msg ${m.from}`}>{m.text}</div>
            ))}
            {loading && <div className="chatbot-msg bot" style={{opacity:0.65}}>Typing…</div>}
          </div>
          {msgs.length === 1 && (
            <div className="chatbot-quick">
              {quickQ.map(q => (
                <button key={q} className="chatbot-chip" onClick={() => setInput(q)}>{q}</button>
              ))}
            </div>
          )}
          <form className="chatbot-input" onSubmit={send}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about fees, courses, admission…" />
            <button type="submit" disabled={loading}>→</button>
          </form>
        </div>
      )}
    </>
  )
}

/* ─── FOOTER ─────────────────────────────────────────── */
function InstFooter({ inst }) {
  const base = `/${inst.slug}`
  return (
    <footer className="inst-footer">
      <div className="inst-footer-grid">
        <div className="inst-footer-brand">
          <div className="inst-footer-name">🏛️ {inst.name}</div>
          <div className="inst-footer-tag">{inst.tagline}</div>
          <p>{inst.about?.slice(0, 160)}…</p>
          <div className="inst-footer-social">
            {inst.socialLinks?.whatsapp  && <a href={`https://wa.me/${inst.socialLinks.whatsapp}`} target="_blank" rel="noreferrer">💬</a>}
            {inst.socialLinks?.facebook  && <a href={inst.socialLinks.facebook}  target="_blank" rel="noreferrer">f</a>}
            {inst.socialLinks?.instagram && <a href={inst.socialLinks.instagram} target="_blank" rel="noreferrer">📷</a>}
          </div>
        </div>
        <div className="inst-footer-col">
          <strong>Academic</strong>
          <Link to={`${base}/courses`}>Programs Offered</Link>
          <Link to={`${base}/fees`}>Fee Structure</Link>
          <Link to={`${base}/faculty`}>Faculty</Link>
          <Link to={`${base}/success`}>Achievements</Link>
          <Link to={`${base}/gallery`}>Gallery</Link>
        </div>
        <div className="inst-footer-col">
          <strong>Admissions</strong>
          <Link to={`${base}/admission`}>Apply Now</Link>
          <Link to={`${base}/inquiry`}>Send Inquiry</Link>
          <Link to={`${base}/parent-info`}>Parent Guide</Link>
          <Link to={`${base}/notices`}>Notice Board</Link>
          <Link to={`${base}/branches`}>Our Branches</Link>
        </div>
        <div className="inst-footer-col">
          <strong>Contact</strong>
          <span>📞 {inst.phone}</span>
          {inst.email && <span>✉️ {inst.email}</span>}
          <span>📍 {inst.address}</span>
          <span>{inst.city}, {inst.state}</span>
          <span>🕐 {inst.timings}</span>
        </div>
      </div>
      <div className="inst-footer-bottom">
        <span>© {new Date().getFullYear()} {inst.name}, {inst.city}. All rights reserved.</span>
        <span className="inst-footer-accred">Powered by 🎓 EduLaunch</span>
      </div>
    </footer>
  )
}

/* ═══ PAGE COMPONENTS ═══════════════════════════════════ */

/* ─── HOME ───────────────────────────────────────────── */
function SchoolHome({ inst }) {
  const nav  = useNavigate()
  const base = `/${inst.slug}`

  return (
    <main>
      {/* HERO */}
      <section className="inst-hero" style={inst.campusImage ? {
        backgroundImage: `linear-gradient(to bottom, rgba(10,25,60,0.82) 0%, rgba(15,36,72,0.75) 60%, rgba(20,40,80,0.9) 100%), url(${inst.campusImage})`,
        backgroundSize: 'cover', backgroundPosition: 'center top', backgroundRepeat: 'no-repeat'
      } : {}}>
        {!inst.campusImage && <div className="inst-hero-pattern" />}
        <div className="inst-hero-content">
          <div className="inst-hero-badge">Admissions Open 2025–26 · {inst.accreditation || `Est. ${inst.established || new Date(inst.createdAt).getFullYear()}`}</div>
          {inst.logo ? (
            <div style={{ width:110, height:110, borderRadius:'50%', border:'3px solid rgba(201,152,58,0.7)', background:'rgba(255,255,255,0.97)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', boxShadow:'0 8px 32px rgba(0,0,0,0.35)', overflow:'hidden', padding:'6px' }}>
              <img src={inst.logo} alt={`${inst.name} logo`} style={{ width:'100%', height:'100%', objectFit:'contain' }} />
            </div>
          ) : (
            <div className="inst-hero-crest">🏛️</div>
          )}
          {inst.nameKannada && (
            <div style={{ fontFamily:'Noto Sans Kannada, sans-serif', fontSize:'1rem', color:'rgba(255,255,255,0.6)', marginBottom:'0.35rem', fontStyle:'italic' }}>
              {inst.nameKannada}
            </div>
          )}
          <h1 className="inst-hero-name">{inst.name}</h1>
          <div className="inst-hero-tagline">{inst.tagline}</div>
          <p className="inst-hero-sub">{inst.about?.slice(0, 200)}…</p>
          <div className="inst-hero-meta">
            <div className="inst-hero-meta-item">
              <strong>{inst.established || new Date(inst.createdAt).getFullYear()}</strong><span>Established</span>
            </div>
            <div className="inst-hero-meta-div" />
            <div className="inst-hero-meta-item">
              <strong>3000+</strong><span>Students</span>
            </div>
            <div className="inst-hero-meta-div" />
            <div className="inst-hero-meta-item">
              <strong>150+</strong><span>Faculty</span>
            </div>
            <div className="inst-hero-meta-div" />
            <div className="inst-hero-meta-item">
              <strong>{inst.courses?.length || 6}+</strong><span>Programs</span>
            </div>
          </div>
          <div className="inst-hero-btns">
            <button className="inst-hero-btn-main" onClick={() => nav(`${base}/admission`)}>
              📝 Apply for Admission
            </button>
            <button className="inst-hero-btn-ghost" onClick={() => nav(`${base}/courses`)}>
              Explore Programs →
            </button>
          </div>
        </div>
        <div className="inst-hero-overlay" />
      </section>

      {/* TICKER */}
      {(() => {
        const notices = JSON.parse(localStorage.getItem('edulaunch_notices') || '[]').filter(n => n.institutionId === inst.id)
        if (!notices.length) return null
        return (
          <div className="inst-ticker">
            <div className="inst-ticker-inner">
              <span className="inst-ticker-label">📢 Latest</span>
              <span className="inst-ticker-text">{notices[0]?.title} — {notices[1]?.title || ''}</span>
            </div>
          </div>
        )
      })()}

      {/* STATS BAR */}
      <div className="inst-stats-bar">
        <div className="inst-stats-bar-inner">
          {[['3000+','Students Enrolled'],['150+','Expert Faculty'],['90%+','Placement Rate'],[`${inst.courses?.length || 6}+`,'Programs']].map(([v, l]) => (
            <div key={l} className="inst-stat-item">
              <span className="inst-stat-num">{v}</span>
              <div className="inst-stat-label">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PROGRAMS PREVIEW */}
      <section className="inst-section inst-section-alt">
        <div className="inst-container">
          <div className="inst-sec-head">
            <span className="inst-sec-label">Academic Programmes</span>
            <h2>Courses We Offer</h2>
            <div className="inst-sec-rule" />
            <p>Expert-led programs designed to build strong academic foundations and prepare students for excellence</p>
          </div>
          <div className="inst-programs-grid">
            {inst.courses?.slice(0, 4).map(c => (
              <div key={c.id} className="inst-prog-card">
                <div className="inst-prog-icon">📚</div>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <div className="inst-prog-meta">
                  {c.timings && <span className="inst-prog-tag">⏱ {c.timings}</span>}
                  {c.fee     && <span className="inst-prog-tag gold">₹{c.fee}/mo</span>}
                  {c.duration && <span className="inst-prog-tag">{c.duration}</span>}
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:'2rem'}}>
            <button className="inst-btn-primary" onClick={() => nav(`${base}/courses`)}>View All Programs →</button>
          </div>
        </div>
      </section>

      {/* PRINCIPAL'S MESSAGE */}
      <section className="inst-section">
        <div className="inst-container">
          <div className="inst-sec-head">
            <span className="inst-sec-label">From the Management</span>
            <h2>Principal's Message</h2>
            <div className="inst-sec-rule" />
          </div>
          <div className="inst-principal-card">
            <div className="inst-principal-avatar">P</div>
            <div>
              <p className="inst-principal-quote">
                "At {inst.name}, we believe every student carries within them an extraordinary potential. Our mission is to create an environment that nurtures curiosity, builds character, and inspires excellence. We are committed to providing world-class education that prepares our students not just for examinations, but for life."
              </p>
              <div className="inst-principal-name">The Principal</div>
              <div className="inst-principal-role">{inst.name}, {inst.city}</div>
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES PREVIEW */}
      {inst.successStories?.length > 0 && (
        <section className="inst-section inst-section-alt">
          <div className="inst-container">
            <div className="inst-sec-head">
              <span className="inst-sec-label">Student Achievements</span>
              <h2>Our Pride — Success Stories</h2>
              <div className="inst-sec-rule" />
            </div>
            <div className="inst-success-grid">
              {inst.successStories.slice(0,3).map(s => (
                <div key={s.id} className="inst-success-card">
                  <div className="inst-success-medal">🏆</div>
                  <h3>{s.studentName}</h3>
                  <div className="inst-success-achv">{s.achievement}</div>
                  <p>{s.description?.slice(0, 130)}…</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {inst.testimonials?.length > 0 && (
        <section className="inst-section">
          <div className="inst-container">
            <div className="inst-sec-head">
              <span className="inst-sec-label">Parent Testimonials</span>
              <h2>What Parents Say</h2>
              <div className="inst-sec-rule" />
              <p>Trusted by hundreds of families across {inst.city}</p>
            </div>
            <div className="inst-testi-grid">
              {inst.testimonials.map(t => (
                <div key={t.id} className="inst-testi-card">
                  <div className="inst-testi-stars">{'⭐'.repeat(t.rating)}</div>
                  <p className="inst-testi-text">"{t.content}"</p>
                  <div className="inst-testi-author">
                    <div className="inst-testi-avatar">{t.parentName.charAt(0)}</div>
                    <div className="inst-testi-by">
                      <strong>{t.parentName}</strong>
                      <span>Parent of {t.studentName}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="inst-cta-section">
        <div className="inst-container">
          <h2>Begin Your Academic Journey at {inst.name}</h2>
          <p>Admissions are now open for the 2025–26 academic year. Limited seats available. Apply today and join our community of achievers.</p>
          <div style={{display:'flex', gap:'1rem', marginTop:'2rem', justifyContent:'center', flexWrap:'wrap'}}>
            <button className="inst-hero-btn-main" onClick={() => nav(`${base}/admission`)}>Apply for Admission →</button>
            <button className="inst-hero-btn-ghost" onClick={() => nav(`${base}/inquiry`)}>Send an Inquiry</button>
          </div>
        </div>
      </section>
    </main>
  )
}

/* ─── ABOUT ───────────────────────────────────────────── */
function SchoolAbout({ inst }) {
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>About Us</span></div>
        <h1>About {inst.name}</h1>
        <p>Our story, our values, our commitment to excellence</p>
      </div>
      <div className="inst-page-content">
        <div className="inst-about-grid">
          <div>
            <div className="inst-sec-head" style={{textAlign:'left'}}>
              <span className="inst-sec-label">Our Story</span>
              <h2>Who We Are</h2>
              <div className="inst-sec-rule" style={{margin:'0.75rem 0 1rem'}} />
            </div>
            <p style={{color:'var(--inst-muted)', lineHeight:1.9, fontSize:'0.97rem'}}>{inst.about}</p>
            <div className="inst-info-list" style={{marginTop:'1.75rem'}}>
              <div className="inst-info-item"><strong>📍 Address:</strong><span>{inst.address}, {inst.city}, {inst.state}</span></div>
              <div className="inst-info-item"><strong>📞 Phone:</strong><span>{inst.phone}</span></div>
              {inst.email && <div className="inst-info-item"><strong>✉️ Email:</strong><span>{inst.email}</span></div>}
              <div className="inst-info-item"><strong>🕐 Timings:</strong><span>{inst.timings}</span></div>
            </div>
          </div>
          <div>
            <div className="inst-contact-card">
              <div className="inst-sec-head" style={{textAlign:'left', marginBottom:'1.25rem'}}>
                <h3 style={{fontFamily:'var(--inst-font-head)', color:'var(--inst-primary)', fontSize:'1.25rem'}}>Why Choose Us?</h3>
              </div>
              <div className="inst-why-list">
                {['Experienced & qualified faculty','Personalised attention to every student','Regular mock tests & internal assessments','Transparent & affordable fee structure','Proven track record of academic results','Safe, structured & disciplined environment','Flexible batch timings for all grades','Comprehensive study materials provided'].map(p => (
                  <div key={p} className="inst-why-item"><span>✔</span> {p}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

/* ─── COURSES / PROGRAMS ──────────────────────────────── */
function SchoolCourses({ inst }) {
  const nav = useNavigate()
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Programs</span></div>
        <h1>Academic Programs</h1>
        <p>Structured programmes designed for academic excellence and competitive success</p>
      </div>
      <div className="inst-page-content">
        <div className="inst-programs-grid">
          {inst.courses?.map(c => (
            <div key={c.id} className="inst-prog-card">
              <div className="inst-prog-icon">📚</div>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
              <hr style={{border:'none',borderTop:'1px solid var(--inst-border)',margin:'1rem 0'}} />
              <div style={{display:'flex', flexDirection:'column', gap:'0.4rem', fontSize:'0.88rem', color:'var(--inst-muted)'}}>
                {c.fee      && <div style={{display:'flex',justifyContent:'space-between'}}><span>Monthly Fee</span><strong style={{color:'var(--inst-primary)'}}>₹{c.fee}</strong></div>}
                {c.duration && <div style={{display:'flex',justifyContent:'space-between'}}><span>Duration</span><strong>{c.duration}</strong></div>}
                {c.timings  && <div style={{display:'flex',justifyContent:'space-between'}}><span>Batch Timing</span><strong>{c.timings}</strong></div>}
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center', marginTop:'2.5rem'}}>
          <button className="inst-btn-gold" onClick={() => nav(`/${inst.slug}/admission`)}>📝 Enrol Now</button>
        </div>
      </div>
    </main>
  )
}

/* ─── FEE STRUCTURE ───────────────────────────────────── */
function SchoolFees({ inst }) {
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Fee Structure</span></div>
        <h1>Fee Structure</h1>
        <p>Transparent and affordable fees with no hidden charges</p>
      </div>
      <div className="inst-page-content" style={{maxWidth:860}}>
        <div className="inst-contact-card" style={{marginBottom:'1.5rem', display:'flex', gap:'1rem', alignItems:'flex-start'}}>
          <span style={{fontSize:'1.5rem'}}>💡</span>
          <p style={{margin:0, color:'var(--inst-muted)', fontSize:'0.95rem', lineHeight:1.7}}>
            All fees listed are per month unless otherwise stated. We offer <strong>sibling discounts</strong> and <strong>merit-based scholarships</strong> for outstanding students. Annual payment attracts an additional concession of one month's fee.
          </p>
        </div>
        <div className="inst-table-wrap">
          <table className="inst-table">
            <thead>
              <tr>
                <th>Programme</th>
                <th>Duration</th>
                <th>Batch Timing</th>
                <th>Monthly Fee</th>
                <th>Annual (11 months)</th>
              </tr>
            </thead>
            <tbody>
              {inst.courses?.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.duration || '12 months'}</td>
                  <td>{c.timings || 'Flexible'}</td>
                  <td><span className="inst-badge inst-badge-primary">₹{c.fee}/mo</span></td>
                  <td style={{color:'var(--inst-muted)'}}>₹{Math.round(c.fee * 11)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="inst-contact-card" style={{marginTop:'1.5rem'}}>
          <h3 style={{fontFamily:'var(--inst-font-head)', color:'var(--inst-primary)', marginBottom:'0.75rem'}}>Payment Methods Accepted</h3>
          <div className="inst-pay-grid">
            {['💵 Cash at Counter', '📱 UPI / PhonePe / GPay', '🏦 Bank Transfer / NEFT', '💳 Online Payment Portal'].map(m => (
              <div key={m} className="inst-pay-item">{m}</div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

/* ─── FACULTY ─────────────────────────────────────────── */
function SchoolFaculty({ inst }) {
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Faculty</span></div>
        <h1>Our Distinguished Faculty</h1>
        <p>Experienced educators dedicated to shaping the next generation of achievers</p>
      </div>
      <div className="inst-page-content">
        <div className="inst-faculty-grid">
          {inst.faculty?.map(f => (
            <div key={f.id} className="inst-faculty-card">
              <div className="inst-faculty-photo">
                <div className="inst-faculty-photo-letter">{f.name.charAt(0)}</div>
              </div>
              <div className="inst-faculty-body">
                <h3>{f.name}</h3>
                <div className="inst-faculty-dept">{f.subject}</div>
                <div className="inst-faculty-meta">
                  {f.designation   && <span>🏅 {f.designation}</span>}
                  {f.qualification && <span>🎓 {f.qualification}</span>}
                  {f.experience    && <span>⏳ {f.experience} Experience</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

/* ─── GALLERY ─────────────────────────────────────────── */
function SchoolGallery({ inst }) {
  const images = inst.galleryImages?.length ? inst.galleryImages : [
    { id:'g1', emoji:'🏆', caption:'Annual Prize Distribution 2024' },
    { id:'g2', emoji:'🔬', caption:'Science Exhibition' },
    { id:'g3', emoji:'📚', caption:'Classroom Session' },
    { id:'g4', emoji:'🎨', caption:'Arts & Crafts Day' },
    { id:'g5', emoji:'🏅', caption:'Sports Day 2024' },
    { id:'g6', emoji:'🎓', caption:'Board Exam Toppers' },
    { id:'g7', emoji:'👨‍🏫', caption:'Parent-Teacher Meeting' },
    { id:'g8', emoji:'🎉', caption:'Annual Day Celebration' },
  ]
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Gallery</span></div>
        <h1>Photo Gallery</h1>
        <p>Glimpses of campus life, achievements, and memorable moments</p>
      </div>
      <div className="inst-page-content">
        <div className="inst-gallery-grid">
          {images.map(img => (
            <div key={img.id} className="inst-gallery-item">
              <div className="inst-gallery-thumb">{img.emoji || '📸'}</div>
              <div className="inst-gallery-caption">{img.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

/* ─── NOTICE BOARD ────────────────────────────────────── */
function SchoolNotices({ inst }) {
  const [notices, setNotices] = useState([])
  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('edulaunch_notices') || '[]')
    setNotices(all.filter(n => n.institutionId === inst.id))
  }, [inst.id])

  const catBadge = { exam:'inst-badge-blue', holiday:'inst-badge-green', fee:'inst-badge-orange', general:'inst-badge-primary' }
  const catLabel = { exam:'Examination', holiday:'Holiday', fee:'Fee Notice', general:'General' }

  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Notice Board</span></div>
        <h1>Official Notice Board</h1>
        <p>Important announcements, circulars, and updates from the institution</p>
      </div>
      <div className="inst-page-content" style={{maxWidth:820}}>
        {notices.length === 0 && (
          <div style={{textAlign:'center', padding:'3rem', color:'var(--inst-muted)'}}>No notices posted yet.</div>
        )}
        {[...notices].sort((a,b) => (b.isPinned?1:0)-(a.isPinned?1:0)).map(n => (
          <div key={n.id} className={`inst-notice-card ${n.isPinned?'pinned':''} ${n.category||''}`}>
            <div className="inst-notice-header">
              <h4>{n.isPinned && '📌 '}{n.title}</h4>
              <span className={`inst-badge ${catBadge[n.category] || 'inst-badge-primary'}`}>
                {catLabel[n.category] || 'General'}
              </span>
            </div>
            <p className="inst-notice-body">{n.content}</p>
            <div className="inst-notice-date">
              📅 {new Date(n.publishedAt).toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

/* ─── ACHIEVEMENTS / SUCCESS STORIES ────────────────────── */
function SchoolSuccess({ inst }) {
  const stories = inst.successStories?.length ? inst.successStories : [
    { id:'s1', studentName:'Ananya Gowda',  achievement:'98% in SSLC 2024',   description:'Joined in Class 9 and improved from 72% to 98% with dedicated coaching and regular mock tests.', year:'2024' },
    { id:'s2', studentName:'Rohit Sharma',  achievement:'CET Rank 450',        description:'Consistent performance in PUC Science batch helped crack CET with an outstanding rank.', year:'2024' },
    { id:'s3', studentName:'Preethi Rao',   achievement:'NEET Qualifier 2024', description:"Focused Biology and Chemistry sessions helped qualify NEET with an excellent score.", year:'2024' },
  ]
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Achievements</span></div>
        <h1>Academic Achievements</h1>
        <p>Stories of our students who set benchmarks of excellence</p>
      </div>
      <div className="inst-page-content">
        <div className="inst-success-grid">
          {stories.map(s => (
            <div key={s.id} className="inst-success-card">
              <div className="inst-success-medal">🏆</div>
              <span className="inst-badge inst-badge-primary" style={{marginBottom:'0.5rem', display:'inline-block'}}>{s.year} Batch</span>
              <h3>{s.studentName}</h3>
              <div className="inst-success-achv">{s.achievement}</div>
              <p style={{marginTop:'0.75rem', fontSize:'0.9rem', lineHeight:1.7, color:'var(--inst-muted)'}}>{s.description}</p>
            </div>
          ))}
        </div>
        <div className="inst-contact-card" style={{marginTop:'2.5rem'}}>
          <div className="inst-result-stats">
            {[['200+','Students Placed'],['98%','Average Pass Rate'],['50+','Top Performers'],['10+','Years of Excellence']].map(([v,l]) => (
              <div key={l} className="inst-result-stat"><strong>{v}</strong><span>{l}</span></div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

/* ─── BRANCHES ────────────────────────────────────────── */
function SchoolBranches({ inst }) {
  const branches = inst.branches?.length ? inst.branches : [
    { id:'b1', name:'Main Branch', address: inst.address || inst.city, phone: inst.phone, timings: inst.timings },
  ]
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Branches</span></div>
        <h1>Our Branches</h1>
        <p>Conveniently located centres across the city</p>
      </div>
      <div className="inst-page-content">
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'1.25rem'}}>
          {branches.map((b, i) => (
            <div key={b.id} className="inst-contact-card">
              <div className="inst-branch-num">Branch {String(i+1).padStart(2,'0')}</div>
              <h3 style={{fontFamily:'var(--inst-font-head)', color:'var(--inst-primary)', marginBottom:'1.25rem'}}>{b.name}</h3>
              <div className="inst-contact-item">
                <div className="inst-contact-icon">📍</div>
                <div><strong>Address</strong><p>{b.address}</p></div>
              </div>
              <div className="inst-contact-item">
                <div className="inst-contact-icon">📞</div>
                <div><strong>Phone</strong><p>{b.phone}</p></div>
              </div>
              <div className="inst-contact-item">
                <div className="inst-contact-icon">🕐</div>
                <div><strong>Timings</strong><p>{b.timings}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

/* ─── PARENT INFORMATION ──────────────────────────────── */
function SchoolParentInfo({ inst }) {
  const pi = inst.parentInfo || {
    safeEnv:      'Our campus ensures student safety with controlled entry-exit, CCTV surveillance, and dedicated support staff.',
    communication:'Weekly WhatsApp updates, monthly parent meetings, and a 24/7 AI chatbot for instant answers.',
    fees:         'Transparent fee structure with no hidden charges. Flexible monthly, quarterly, or annual payment options.',
    transport:    'Our branches are conveniently accessible by local transport and auto-rickshaw.',
  }
  const sections = [
    { icon:'🛡️', title:'Safe & Secure Environment',  content: pi.safeEnv },
    { icon:'📱', title:'Parent Communication',        content: pi.communication },
    { icon:'💰', title:'Fee Transparency',            content: pi.fees },
    { icon:'🚌', title:'Transport & Accessibility',   content: pi.transport },
  ]
  const faq = [
    { q:"How do I monitor my child's academic progress?",  a:'We send weekly WhatsApp progress reports with scores and attendance. Monthly parent-teacher meetings are conducted.' },
    { q:'What if my child misses a class?',                a:'Missed classes can be compensated with additional make-up sessions at no extra charge. Attendance records are shared monthly.' },
    { q:'Is there a free trial class?',                    a:'Yes! New students can attend one free trial class. Contact us to schedule your trial session.' },
    { q:'What payment methods are accepted?',              a:'Cash, UPI (PhonePe/GPay), bank transfer, or via our online payment portal. Receipts provided for all payments.' },
    { q:'Are scholarships available?',                     a:'Yes. We offer merit-based scholarships for academically excellent students and sibling discounts for families with more than one child enrolled.' },
  ]
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Parent Guide</span></div>
        <h1>Parent Information Guide</h1>
        <p>Everything you need to know to support your child's journey with us</p>
      </div>
      <div className="inst-page-content">
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1.25rem', marginBottom:'2rem'}}>
          {sections.map(s => (
            <div key={s.title} className="inst-contact-card">
              <div style={{fontSize:'2rem', marginBottom:'0.75rem'}}>{s.icon}</div>
              <h3 style={{fontFamily:'var(--inst-font-head)', color:'var(--inst-primary)', marginBottom:'0.5rem', fontSize:'1rem'}}>{s.title}</h3>
              <p style={{color:'var(--inst-muted)', fontSize:'0.92rem', lineHeight:1.7, margin:0}}>{s.content}</p>
            </div>
          ))}
        </div>
        <div className="inst-contact-card">
          <h3 style={{fontFamily:'var(--inst-font-head)', color:'var(--inst-primary)', marginBottom:'1.25rem', fontSize:'1.25rem'}}>Frequently Asked Questions</h3>
          {faq.map(f => (
            <div key={f.q} className="inst-faq-item">
              <div className="inst-faq-q">❓ {f.q}</div>
              <div className="inst-faq-a">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

/* ─── ADMISSION FORM ──────────────────────────────────── */
function SchoolAdmission({ inst }) {
  const [form, setForm] = useState({ studentName:'', studentAge:'', parentName:'', parentPhone:'', parentEmail:'', courseInterest:'', message:'' })
  const [submitted, setSubmitted] = useState(false)
  function handle(e) { setForm(f => ({...f, [e.target.name]: e.target.value})) }
  function submit(e) {
    e.preventDefault()
    saveAdmission({ id: generateId(), institutionId: inst.id, ...form, status:'pending', submittedAt: new Date().toISOString() })
    setSubmitted(true)
  }
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Apply</span></div>
        <h1>Admission Application</h1>
        <p>Fill in the form below — our team will contact you within 24 hours</p>
      </div>
      <div className="inst-page-content" style={{maxWidth:680}}>
        {submitted ? (
          <div className="inst-success-msg">
            <div style={{fontSize:'4rem'}}>✅</div>
            <h2>Application Submitted!</h2>
            <p style={{color:'var(--inst-muted)', lineHeight:1.7}}>
              Thank you for applying to <strong>{inst.name}</strong>. We will contact <strong>{form.parentName}</strong> at <strong>{form.parentPhone}</strong> within 24 hours to guide you through the next steps.
            </p>
          </div>
        ) : (
          <div className="inst-form-card">
            <div className="inst-sec-head" style={{textAlign:'left', marginBottom:'1.5rem'}}>
              <span className="inst-sec-label">Admission Form 2025–26</span>
              <h2 style={{fontSize:'1.5rem'}}>Student Enrollment Application</h2>
              <div className="inst-sec-rule" style={{margin:'0.5rem 0 0'}} />
            </div>
            <form onSubmit={submit}>
              <div className="inst-grid-2">
                <div className="inst-form-group"><label className="inst-form-label">Student Full Name *</label><input className="inst-form-input" name="studentName" placeholder="e.g. Kiran Reddy" value={form.studentName} onChange={handle} required /></div>
                <div className="inst-form-group"><label className="inst-form-label">Student Age</label><input className="inst-form-input" name="studentAge" type="number" placeholder="14" value={form.studentAge} onChange={handle} /></div>
                <div className="inst-form-group"><label className="inst-form-label">Parent / Guardian Name *</label><input className="inst-form-input" name="parentName" placeholder="e.g. Venkat Reddy" value={form.parentName} onChange={handle} required /></div>
                <div className="inst-form-group"><label className="inst-form-label">Contact Number *</label><input className="inst-form-input" name="parentPhone" placeholder="9876543210" value={form.parentPhone} onChange={handle} required /></div>
              </div>
              <div className="inst-form-group"><label className="inst-form-label">Email Address</label><input className="inst-form-input" name="parentEmail" type="email" placeholder="parent@gmail.com" value={form.parentEmail} onChange={handle} /></div>
              <div className="inst-form-group">
                <label className="inst-form-label">Programme of Interest</label>
                <select className="inst-form-input" name="courseInterest" value={form.courseInterest} onChange={handle}>
                  <option value="">Select a programme…</option>
                  {inst.courses?.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="inst-form-group"><label className="inst-form-label">Additional Information</label><textarea className="inst-form-input" name="message" placeholder="Any special requirements or questions for us…" value={form.message} onChange={handle} rows={3} style={{resize:'vertical'}} /></div>
              <button type="submit" className="inst-submit-btn">Submit Application →</button>
            </form>
          </div>
        )}
      </div>
    </main>
  )
}

/* ─── INQUIRY FORM ────────────────────────────────────── */
function SchoolInquiry({ inst }) {
  const [form, setForm] = useState({ name:'', phone:'', email:'', subject:'', message:'', type:'course-info' })
  const [submitted, setSubmitted] = useState(false)
  function handle(e) { setForm(f => ({...f, [e.target.name]: e.target.value})) }
  function submit(e) {
    e.preventDefault()
    saveInquiry({ id: generateId(), institutionId: inst.id, ...form, status:'new', reply:'', createdAt: new Date().toISOString() })
    setSubmitted(true)
  }
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Inquiry</span></div>
        <h1>Send an Inquiry</h1>
        <p>We will respond to your inquiry within a few hours on working days</p>
      </div>
      <div className="inst-page-content" style={{maxWidth:680}}>
        {submitted ? (
          <div className="inst-success-msg">
            <div style={{fontSize:'4rem'}}>📨</div>
            <h2>Inquiry Received!</h2>
            <p style={{color:'var(--inst-muted)', lineHeight:1.7}}>Thank you, <strong>{form.name}</strong>! We will get back to you at <strong>{form.phone}</strong> shortly.</p>
          </div>
        ) : (
          <div className="inst-form-card">
            <div className="inst-sec-head" style={{textAlign:'left', marginBottom:'1.5rem'}}>
              <span className="inst-sec-label">General Inquiry</span>
              <h2 style={{fontSize:'1.5rem'}}>How can we help you?</h2>
              <div className="inst-sec-rule" style={{margin:'0.5rem 0 0'}} />
            </div>
            <form onSubmit={submit}>
              <div className="inst-grid-2">
                <div className="inst-form-group"><label className="inst-form-label">Your Name *</label><input className="inst-form-input" name="name" placeholder="Your full name" value={form.name} onChange={handle} required /></div>
                <div className="inst-form-group"><label className="inst-form-label">Phone Number *</label><input className="inst-form-input" name="phone" placeholder="9876543210" value={form.phone} onChange={handle} required /></div>
              </div>
              <div className="inst-form-group"><label className="inst-form-label">Email Address</label><input className="inst-form-input" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handle} /></div>
              <div className="inst-form-group">
                <label className="inst-form-label">Inquiry Type</label>
                <select className="inst-form-input" name="type" value={form.type} onChange={handle}>
                  <option value="course-info">Course / Programme Information</option>
                  <option value="fee-info">Fee & Scholarship Details</option>
                  <option value="callback">Request a Callback</option>
                  <option value="general">General Query</option>
                </select>
              </div>
              <div className="inst-form-group"><label className="inst-form-label">Subject *</label><input className="inst-form-input" name="subject" placeholder="What would you like to know?" value={form.subject} onChange={handle} required /></div>
              <div className="inst-form-group"><label className="inst-form-label">Your Message</label><textarea className="inst-form-input" name="message" placeholder="Please describe your query in detail…" value={form.message} onChange={handle} rows={4} style={{resize:'vertical'}} /></div>
              <button type="submit" className="inst-submit-btn">Send Inquiry →</button>
            </form>
          </div>
        )}
      </div>
    </main>
  )
}

/* ─── CONTACT ─────────────────────────────────────────── */
function SchoolContact({ inst }) {
  return (
    <main className="inst-page">
      <div className="inst-page-hero">
        <div className="inst-breadcrumb"><span>Home</span><span className="sep">›</span><span>Contact</span></div>
        <h1>Contact Us</h1>
        <p>We are here to help — reach out to us anytime</p>
      </div>
      <div className="inst-page-content">
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem'}}>
          <div className="inst-contact-card">
            <h3 style={{fontFamily:'var(--inst-font-head)', color:'var(--inst-primary)', marginBottom:'1.5rem', fontSize:'1.2rem'}}>Reach Us</h3>
            <div className="inst-contact-item">
              <div className="inst-contact-icon">📍</div>
              <div><strong>Address</strong><p>{inst.address}, {inst.city}, {inst.state}</p></div>
            </div>
            <div className="inst-contact-item">
              <div className="inst-contact-icon">📞</div>
              <div><strong>Phone</strong><p>{inst.phone}</p></div>
            </div>
            {inst.email && (
              <div className="inst-contact-item">
                <div className="inst-contact-icon">✉️</div>
                <div><strong>Email</strong><p>{inst.email}</p></div>
              </div>
            )}
            <div className="inst-contact-item">
              <div className="inst-contact-icon">🕐</div>
              <div><strong>Office Hours</strong><p>{inst.timings}</p></div>
            </div>
            {inst.socialLinks && (
              <div className="inst-social-row">
                {inst.socialLinks.whatsapp  && <a href={`https://wa.me/${inst.socialLinks.whatsapp}`} className="inst-social-btn" target="_blank" rel="noreferrer">💬 WhatsApp</a>}
                {inst.socialLinks.facebook  && <a href={inst.socialLinks.facebook}  className="inst-social-btn" target="_blank" rel="noreferrer">Facebook</a>}
                {inst.socialLinks.instagram && <a href={inst.socialLinks.instagram} className="inst-social-btn" target="_blank" rel="noreferrer">Instagram</a>}
              </div>
            )}
          </div>
          <div className="inst-map-box">
            <div>
              <div style={{fontSize:'3rem', marginBottom:'0.5rem'}}>📍</div>
              <strong style={{color:'var(--inst-primary)', fontFamily:'var(--inst-font-head)'}}>{inst.name}</strong>
              <p>{inst.address}, {inst.city}</p>
              {inst.mapEmbed && (
                <a href={inst.mapEmbed} target="_blank" rel="noreferrer"
                   style={{display:'inline-block', marginTop:'0.75rem', padding:'0.45rem 1rem', background:'var(--inst-primary)', color:'#fff', borderRadius:'6px', fontSize:'0.85rem', fontWeight:600, textDecoration:'none'}}>
                  Open in Google Maps →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

/* ─── ROOT ────────────────────────────────────────────── */
export default function GeneratedSite() {
  const { slug } = useParams()
  const inst = getInstitutionBySlug(slug)

  if (!inst) {
    return (
      <div style={{minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem', background:'#f5f4f0'}}>
        <div style={{fontSize:'3rem'}}>🏛️</div>
        <h2 style={{fontFamily:"'Playfair Display', serif", color:'#1a3a6b'}}>Institution Not Found</h2>
        <p style={{color:'#5a5a6e'}}>No institution found for "{slug}".</p>
        <Link to="/register" style={{background:'#1a3a6b', color:'#fff', padding:'0.75rem 1.5rem', borderRadius:'8px', fontWeight:700, textDecoration:'none'}}>
          Create Your Institution Website →
        </Link>
      </div>
    )
  }

  return (
    <div className="generated-site" data-theme={inst.theme || 'modern'}>
      <TopStrip inst={inst} />
      <SchoolNav inst={inst} />
      <div>
        <Routes>
          <Route index              element={<SchoolHome       inst={inst} />} />
          <Route path="about"       element={<SchoolAbout      inst={inst} />} />
          <Route path="courses"     element={<SchoolCourses    inst={inst} />} />
          <Route path="fees"        element={<SchoolFees       inst={inst} />} />
          <Route path="faculty"     element={<SchoolFaculty    inst={inst} />} />
          <Route path="gallery"     element={<SchoolGallery    inst={inst} />} />
          <Route path="notices"     element={<SchoolNotices    inst={inst} />} />
          <Route path="success"     element={<SchoolSuccess    inst={inst} />} />
          <Route path="branches"    element={<SchoolBranches   inst={inst} />} />
          <Route path="parent-info" element={<SchoolParentInfo inst={inst} />} />
          <Route path="admission"   element={<SchoolAdmission  inst={inst} />} />
          <Route path="inquiry"     element={<SchoolInquiry    inst={inst} />} />
          <Route path="contact"     element={<SchoolContact    inst={inst} />} />
        </Routes>
        <InstFooter inst={inst} />
      </div>
      <Chatbot inst={inst} />
    </div>
  )
}
