import { useState } from 'react'
import { Link } from 'react-router-dom'
import './LandingPage.css'

const NAV_LINKS = ['Features', 'How It Works', 'Showcase', 'Pricing']

const FEATURES = [
  { icon: '⚡', title: '10-Second Website', desc: 'Fill a form, click Generate — a complete professional school website is live in under 10 seconds. No designers, no agencies, no waiting.' },
  { icon: '🤖', title: 'AI Content Engine', desc: 'AI writes your About Us, course descriptions, taglines, and SEO content automatically in professional, formal language.' },
  { icon: '📋', title: 'Online Admissions', desc: 'Digital admission forms, parent inquiry collection, and real-time application tracking — all built into your website.' },
  { icon: '📢', title: 'Smart Notice Board', desc: 'AI generates and posts exam notices, fee reminders, and holiday announcements. Parents stay informed automatically.' },
  { icon: '💬', title: 'AI Parent Chatbot', desc: '24/7 intelligent chatbot answers parent questions about fees, timings, courses, and admissions using your actual institute data.' },
  { icon: '🌐', title: 'Local Languages', desc: 'Generate your entire website content in English, Kannada, or Hindi. Reach every parent in their preferred language.' },
  { icon: '📊', title: 'Admin Dashboard', desc: 'Manage everything from one place — edit website content, update faculty, manage inquiries, post notices, track admissions.' },
  { icon: '🏢', title: 'Multi-Branch Support', desc: 'Running multiple branches? Manage all locations from a single dashboard with branch-specific contact and timing details.' },
  { icon: '🔍', title: 'SEO-Ready Websites', desc: 'Every generated website is optimized for local search so parents can find you on Google by searching your city and subject.' },
]

const HOW_IT_WORKS = [
  { num: '01', icon: '📝', title: 'Register Your Institution', desc: 'Fill in your school details, courses, faculty, and contact information in our simple guided form.' },
  { num: '02', icon: '🤖', title: 'AI Builds Your Website', desc: 'Our AI generates professional content and assembles a complete, multi-page website automatically.' },
  { num: '03', icon: '🌐', title: 'Go Live Instantly', desc: 'Your website is published immediately. Share the link, collect admissions, and start managing online.' },
]

const WEBSITE_PAGES = [
  'Home Page', 'About Us', 'All Courses', 'Faculty Profiles',
  'Fee Structure', 'Gallery', 'Notice Board', 'Admission Form',
  'Testimonials', 'Contact Us', 'Parent Info', 'Success Stories', 'Branch Details',
]

const PRICING = [
  {
    name: 'Starter', price: '₹0', period: 'Forever free',
    color: 'var(--border)',
    features: ['1 Institution Website', '5 Pages', '10 Admissions/month', 'Notice Board', 'AI Chatbot', 'EduLaunch Subdomain'],
    cta: 'Get Started Free', highlight: false,
  },
  {
    name: 'Pro', price: '₹199', period: '/month',
    color: 'var(--primary)',
    features: ['1 Institution Website', '13 Full Pages', 'Unlimited Admissions', 'AI Content Generation', 'Inquiry Management', 'Custom Domain Ready', 'SEO Optimization', 'Multi-language Support', 'WhatsApp Integration'],
    cta: 'Start Pro Trial', highlight: true,
  },
  {
    name: 'Premium', price: '₹499', period: '/month',
    color: 'var(--accent)',
    features: ['Multiple Branches', '13 Full Pages each', 'Everything in Pro', 'Advanced Analytics', 'Priority Support', 'White-label Option', 'Custom AI Training', 'Bulk SMS/WhatsApp'],
    cta: 'Contact Us', highlight: false,
  },
]

const TESTIMONIALS_LANDING = [
  { name: 'Suresh Gowda', role: 'Director, Vidyashree Tuition Centre', quote: 'We had no website for 12 years. EduLaunch gave us a professional website in under 10 minutes. Our enquiries increased by 3x in the first month!' },
  { name: 'Kavitha Naik', role: 'Principal, Little Scholars Academy', quote: 'The AI chatbot alone has saved us hours of repeated phone calls from parents. Everything from fees to timings is answered automatically.' },
  { name: 'Rajan Iyer', role: 'Founder, IIT-JEE Coaching Centre', quote: 'The online admission form + admin dashboard is exactly what we needed. Now we have zero paperwork and full digital records.' },
]

const STATS = [
  { value: '3.4L+', label: 'Private tuition centres in India' },
  { value: '10sec', label: 'To generate a full website' },
  { value: '13', label: 'Professional pages generated' },
  { value: '₹0', label: 'Cost to get started' },
]

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [email, setEmail] = useState('')

  return (
    <div className="landing">
      {/* ─── NAVBAR ─── */}
      <nav className="lnav">
        <div className="lnav-inner">
          <Link to="/" className="lnav-logo">
            <span className="logo-emoji">🎓</span>
            <span className="logo-text">EduLaunch</span>
            <span className="logo-badge">Beta</span>
          </Link>
          <div className={`lnav-links ${mobileOpen ? 'open' : ''}`}>
            {NAV_LINKS.map(n => <a key={n} href={`#${n.toLowerCase().replace(' ','-')}`} onClick={() => setMobileOpen(false)}>{n}</a>)}
          </div>
          <div className="lnav-actions">
            <Link to="/login" className="btn btn-ghost btn-sm">Sign In</Link>
            <Link to="/login" className="btn btn-primary btn-sm">Get Started Free →</Link>
          </div>
          <button className="lnav-hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="hero-section">
        <div className="hero-bg-mesh" />
        <div className="hero-orbs">
          <div className="hero-orb h-orb-1" />
          <div className="hero-orb h-orb-2" />
          <div className="hero-orb h-orb-3" />
        </div>
        <div className="hero-content container">
          <div className="hero-text">
            <div className="hero-pill animate-fade-in">
              <span className="hero-pill-dot" />
              🇮🇳 Built for India's 3.4 Lakh+ Educational Institutions
            </div>
            <h1 className="hero-h1 animate-slide-up">
              Your School.<br />
              Your Website.<br />
              <span className="gradient-text">Live in 10 Seconds.</span>
            </h1>
            <p className="hero-p">
              EduLaunch is an AI-powered platform that automatically generates a complete professional website for your school, tuition centre, or coaching institute. No coding. No designers. No agency bills.
            </p>
            <div className="hero-cta-row">
              <Link to="/login" className="btn btn-primary btn-xl hero-cta-btn">
                🚀 Create Your Website Free
              </Link>
              <Link to="/vidyashree-tuition" className="btn btn-ghost btn-xl">
                👁️ Live Demo →
              </Link>
            </div>
            <div className="hero-trust-row">
              <span>✅ No credit card</span>
              <span>✅ Free forever plan</span>
              <span>✅ Live in 10 seconds</span>
              <span>✅ 13 pages auto-generated</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-browser animate-float">
              <div className="browser-bar">
                <span className="bdot red" /><span className="bdot yellow" /><span className="bdot green" />
                <span className="browser-url">edulaunch.app/vidyashree-tuition</span>
                <span className="browser-lock">🔒</span>
              </div>
              <div className="browser-body">
                <div className="bsite-nav">
                  <strong>🏫 Vidyashree Tuition Centre</strong>
                  <div className="bsite-nav-links">
                    <span className="active">Home</span><span>Courses</span><span>Faculty</span><span>Contact</span>
                    <span className="bsite-apply">Apply Now</span>
                  </div>
                </div>
                <div className="bsite-hero">
                  <div className="bsite-hero-text">Where Excellence<br />Meets Education</div>
                  <div className="bsite-hero-sub">Premier coaching centre in Mysuru, Karnataka</div>
                  <div className="bsite-hero-btns">
                    <span className="bsite-btn-primary">Apply Now</span>
                    <span className="bsite-btn-ghost">View Courses</span>
                  </div>
                </div>
                <div className="bsite-stats">
                  {[['200+','Students'],['15+','Faculty'],['98%','Results'],['4','Courses']].map(([v,l]) => (
                    <div key={l} className="bsite-stat"><strong>{v}</strong><span>{l}</span></div>
                  ))}
                </div>
                <div className="bsite-courses">
                  {['Mathematics','Science','PUC Batch','English'].map(c => (
                    <div key={c} className="bsite-course-chip">📚 {c}</div>
                  ))}
                </div>
              </div>
            </div>
            <div className="hero-bubble bubble-1 animate-float-delay">
              <span>🤖</span> AI generated About Us in 1.2s
            </div>
            <div className="hero-bubble bubble-2 animate-float">
              <span>📋</span> New admission inquiry!
            </div>
            <div className="hero-bubble bubble-3 animate-float-delay">
              <span>🔍</span> SEO-optimized & live
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            {STATS.map(s => (
              <div key={s.label} className="stat-chip">
                <span className="stat-chip-val">{s.value}</span>
                <span className="stat-chip-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PAGES GENERATED ─── */}
      <section className="pages-section section" id="features">
        <div className="container">
          <div className="section-header">
            <div className="section-pill">What Gets Generated</div>
            <h2>13 Complete Pages. Instantly.</h2>
            <p>One registration form → a fully built, professional multi-page website with all the content your institution needs</p>
          </div>
          <div className="pages-grid">
            {WEBSITE_PAGES.map((p, i) => (
              <div key={p} className="page-chip">
                <span className="page-chip-num">{String(i+1).padStart(2,'0')}</span>
                <span>{p}</span>
                <span className="page-chip-tick">✓</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="features-section section">
        <div className="container">
          <div className="section-header">
            <div className="section-pill">Platform Features</div>
            <h2>Everything Your Institution Needs</h2>
            <p>From website creation to admission management — EduLaunch is a complete digital platform for educational institutions</p>
          </div>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={f.title} className={`feature-card ${i === 0 ? 'feature-highlight' : ''}`}>
                <div className="feature-icon-wrap"><span className="feature-icon">{f.icon}</span></div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="how-section section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <div className="section-pill">Simple Process</div>
            <h2>Go Live in <span className="gradient-text">3 Steps</span></h2>
            <p>Simpler than making a WhatsApp status — but 1000x more powerful</p>
          </div>
          <div className="how-steps">
            {HOW_IT_WORKS.map((s, i) => (
              <div key={s.num} className="how-step">
                <div className="how-step-left">
                  <div className="how-step-num">{s.num}</div>
                  <div className="how-step-ico">{s.icon}</div>
                </div>
                <div className="how-step-right">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                {i < HOW_IT_WORKS.length - 1 && <div className="how-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AI SHOWCASE ─── */}
      <section className="ai-section section" id="showcase">
        <div className="container">
          <div className="ai-inner">
            <div className="ai-text">
              <div className="section-pill">AI Innovation</div>
              <h2>AI That Does the Work<br />You Don't Have Time For</h2>
              <p>Our AI engine handles the hardest parts of running an institution's digital presence — automatically, professionally, and in your local language.</p>
              <ul className="ai-list">
                {[
                  ['✍️', 'AI-written About Us, courses, and faculty descriptions'],
                  ['🔍', 'SEO-optimized content for Google discovery'],
                  ['💬', '24/7 chatbot answering parent FAQs using your real data'],
                  ['📢', 'Smart auto-generation of exam, fee, and holiday notices'],
                  ['🌐', 'Content in English, Kannada, and Hindi natively'],
                  ['🎯', 'Personalized course descriptions that convert visitors'],
                ].map(([ico, txt]) => (
                  <li key={txt}><span>{ico}</span> {txt}</li>
                ))}
              </ul>
              <Link to="/login" className="btn btn-primary btn-lg mt-3">Try AI for Free →</Link>
            </div>
            <div className="ai-demo-card">
              <div className="ai-demo-header">
                <span>🤖 AI Content Generator</span>
                <span className="ai-live-badge">LIVE</span>
              </div>
              <div className="ai-demo-prompt">
                <span className="ai-prompt-label">✍️ Generating About Us for:</span>
                <div className="ai-prompt-val">Vidyashree Tuition Centre, Mysuru</div>
              </div>
              <div className="ai-demo-output">
                <div className="ai-typing">
                  Vidyashree Tuition Centre is a premier coaching institute located in the heart of Mysuru, Karnataka. Founded in 2010, we have been dedicated to providing exceptional academic guidance to students from Classes 5 to 12...
                  <span className="ai-cursor" />
                </div>
              </div>
              <div className="ai-demo-tags">
                <span className="ai-tag">📝 About Us</span>
                <span className="ai-tag">📚 Course Desc</span>
                <span className="ai-tag">🏷️ SEO Tags</span>
                <span className="ai-tag">📢 Notices</span>
                <span className="ai-tag">🤝 FAQ Bot</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="testi-section section">
        <div className="container">
          <div className="section-header">
            <div className="section-pill">Success Stories</div>
            <h2>Trusted by Institutions Across India</h2>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS_LANDING.map(t => (
              <div key={t.name} className="testi-card">
                <div className="testi-stars">⭐⭐⭐⭐⭐</div>
                <p className="testi-quote">"{t.quote}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section className="pricing-section section" id="pricing">
        <div className="container">
          <div className="section-header">
            <div className="section-pill">Simple Pricing</div>
            <h2>Start Free. Scale as You Grow.</h2>
            <p>No hidden charges. No long-term contracts. Switch plans anytime.</p>
          </div>
          <div className="pricing-grid">
            {PRICING.map(p => (
              <div key={p.name} className={`pricing-card ${p.highlight ? 'pricing-highlight' : ''}`}>
                {p.highlight && <div className="pricing-badge">Most Popular</div>}
                <div className="pricing-name">{p.name}</div>
                <div className="pricing-price">
                  <span className="pricing-amt">{p.price}</span>
                  <span className="pricing-period">{p.period}</span>
                </div>
                <ul className="pricing-features">
                  {p.features.map(f => <li key={f}><span>✓</span> {f}</li>)}
                </ul>
                <Link to="/login" className={`btn w-full ${p.highlight ? 'btn-primary' : 'btn-outline'} btn-lg`}>{p.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="final-cta section">
        <div className="container">
          <div className="final-cta-inner">
            <div className="final-cta-glow" />
            <h2>Your School Deserves to Be Online. <span className="gradient-text">Today.</span></h2>
            <p>Join thousands of educational institutions building their digital presence with EduLaunch — the fastest, most affordable, and most powerful website platform for schools and tuition centres.</p>
            <div className="final-cta-email">
              <input
                type="email" placeholder="Enter your email to get started…"
                value={email} onChange={e => setEmail(e.target.value)}
                className="form-control"
              />
              <Link to="/login" className="btn btn-primary">Get Started Free →</Link>
            </div>
            <p className="final-note">No credit card required. Free forever plan available.</p>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="lnav-logo" style={{marginBottom:'0.75rem'}}>
                <span className="logo-emoji">🎓</span>
                <span className="logo-text">EduLaunch</span>
              </div>
              <p>AI-powered website generator for India's educational institutions. Free to start, powerful to scale.</p>
              <div className="footer-social">
                <a href="#" aria-label="Twitter">𝕏</a>
                <a href="#" aria-label="LinkedIn">in</a>
                <a href="#" aria-label="Instagram">📷</a>
              </div>
            </div>
            <div className="footer-col">
              <strong>Product</strong>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <Link to="/login">Get Started</Link>
              <Link to="/login">Admin Login</Link>
            </div>
            <div className="footer-col">
              <strong>Demo</strong>
              <Link to="/vidyashree-tuition">Demo School</Link>
              <Link to="/vidyashree-tuition/courses">Demo Courses</Link>
              <Link to="/vidyashree-tuition/admission">Demo Admission</Link>
              <Link to="/dashboard">Admin Demo</Link>
            </div>
            <div className="footer-col">
              <strong>Company</strong>
              <a href="#">About</a>
              <a href="#">Blog</a>
              <a href="#">Contact</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 EduLaunch. Built with ❤️ for India's educators · Hackathon 2025</span>
            <span>Every school deserves a digital future 🚀</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
