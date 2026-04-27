// ──────────────────────────────────────────────
//  EduLaunch  –  localStorage helpers
// ──────────────────────────────────────────────

const INSTITUTIONS_KEY = 'edulaunch_institutions';
const ADMISSIONS_KEY   = 'edulaunch_admissions';
const NOTICES_KEY      = 'edulaunch_notices';
const INQUIRIES_KEY    = 'edulaunch_inquiries';
const CURRENT_USER_KEY = 'edulaunch_current_user';

/* ─── demo seed ─────────────────────────────── */
export const DEMO_INSTITUTION = {
  id: 'demo-001',
  slug: 'pda-college-engineering',
  name: 'PDA College of Engineering',
  nameKannada: 'ಪಿ.ಡಿ.ಎ. ತಾಂತ್ರಿಕ ಮಹಾವಿದ್ಯಾಲಯ',
  tagline: 'Autonomous Institute Affiliated to VTU Belagavi · Approved by AICTE New Delhi',
  about: 'PDA College of Engineering, Kalaburagi, is a premier autonomous engineering institution established in 1958. Affiliated to Visvesvaraya Technological University (VTU), Belagavi, and approved by the All India Council for Technical Education (AICTE), New Delhi, the college has been a beacon of technical education in Northern Karnataka for over six decades. With state-of-the-art infrastructure, experienced faculty, and a strong industry-academia linkage, PDA College of Engineering continues to shape the next generation of engineers and innovators.',
  address: 'Gulbarga University Campus, Sedam Road',
  city: 'Kalaburagi',
  state: 'Karnataka',
  phone: '08472-263244',
  email: 'principal@pdace.edu.in',
  logo: '/pda-logo.png',
  campusImage: '/pda-campus.jpg',
  theme: 'modern',
  language: 'en',
  timings: 'Mon–Sat: 9:00 AM – 5:00 PM',
  mapEmbed: 'https://maps.google.com/?q=PDA+College+of+Engineering+Kalaburagi',
  established: '1958',
  accreditation: 'Autonomous · VTU Belagavi · AICTE Approved',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: '',
    whatsapp: '9876543210',
  },
  seoKeywords: 'PDA College of Engineering Kalaburagi, best engineering college gulbarga, VTU affiliated college karnataka, AICTE approved engineering',
  branches: [
    { id: 'b1', name: 'Main Campus – Kalaburagi', address: 'Gulbarga University Campus, Sedam Road, Kalaburagi – 585103', phone: '08472-263244', timings: 'Mon–Sat: 9 AM – 5 PM' },
    { id: 'b2', name: 'PDA Extension Centre', address: 'Near Gulbarga University, Kalaburagi', phone: '08472-263245', timings: 'Mon–Sat: 9 AM – 5 PM' },
  ],
  successStories: [
    { id: 's1', studentName: 'Priya Patil',      achievement: 'Placed at Infosys – 6 LPA',  description: 'Priya graduated from the CSE department and secured placement at Infosys with a 6 LPA package, crediting the strong training and placement cell at PDA College.', year: '2024' },
    { id: 's2', studentName: 'Rahul Desai',      achievement: 'GATE AIR 850 – IIT Bombay',  description: 'Rahul from the ECE department cracked GATE 2024 with an All India Rank of 850, securing admission to IIT Bombay for M.Tech Electronics.', year: '2024' },
    { id: 's3', studentName: 'Sneha Kulkarni',   achievement: 'TCS Digital – 7 LPA',        description: 'Sneha from the IT department was selected at TCS Digital with a 7 LPA package after an excellent performance in the campus recruitment drive.', year: '2024' },
    { id: 's4', studentName: 'Mohammed Irfan',  achievement: 'Govt. Engineer – KAS 2024',  description: 'Mohammed from Civil Engineering cleared the Karnataka Administrative Services examination and is now serving as a Junior Civil Engineer with the Karnataka government.', year: '2024' },
  ],
  parentInfo: {
    safeEnv:      'Our 15-acre campus has 24/7 security, CCTV surveillance, and a dedicated emergency response team. Hostel facilities are available separately for boys and girls with wardens.',
    communication: 'Parents receive academic updates via our ERP portal. Parent-teacher meetings are held every semester. The helpdesk is available 9 AM – 5 PM on all working days.',
    fees:         'Fee structures are approved by the Karnataka government and fully transparent. Scholarships available for SC/ST/OBC, EWS and merit holders. Fees payable online or at the accounts office.',
    transport:    'College buses operate on 12 routes covering Kalaburagi city and nearby areas. A nominal fee is charged per semester. Contact the transport office (08472-263246) for route information.',
  },
  courses: [
    { id: 'c1', name: 'B.E. Computer Science & Engineering', fee: 85000, duration: '4 Years (8 Semesters)', timings: '9 AM – 5 PM', description: 'Comprehensive BE covering programming, AI/ML, data structures, databases, networks and software engineering with strong placement support.' },
    { id: 'c2', name: 'B.E. Electronics & Communication',   fee: 82000, duration: '4 Years (8 Semesters)', timings: '9 AM – 5 PM', description: 'Covers analog/digital electronics, VLSI design, signal processing, embedded systems and wireless communications.' },
    { id: 'c3', name: 'B.E. Mechanical Engineering',         fee: 80000, duration: '4 Years (8 Semesters)', timings: '9 AM – 5 PM', description: 'Thermodynamics, manufacturing technology, CAD/CAM, material science and industrial engineering with hands-on lab sessions.' },
    { id: 'c4', name: 'B.E. Civil Engineering',              fee: 78000, duration: '4 Years (8 Semesters)', timings: '9 AM – 5 PM', description: 'Structural, transportation, geotechnical, environmental and water resource engineering programs with field visits.' },
    { id: 'c5', name: 'M.Tech. Computer Science',            fee: 65000, duration: '2 Years (4 Semesters)', timings: '9 AM – 5 PM', description: 'Postgraduate program with specializations in Artificial Intelligence, Machine Learning, and Data Science.' },
    { id: 'c6', name: 'MBA',                                 fee: 70000, duration: '2 Years (4 Semesters)', timings: '9 AM – 5 PM', description: 'AICTE-approved management program with specializations in Finance, Marketing, HR, and Operations.' },
  ],
  faculty: [
    { id: 'f1', name: 'Dr. S. M. Patil',    subject: 'Computer Science', qualification: 'Ph.D (IISc Bangalore)', experience: '22 Years', designation: 'Professor & HOD – CSE' },
    { id: 'f2', name: 'Dr. M. B. Kulkarni', subject: 'Electronics',      qualification: 'Ph.D (VTU)',          experience: '18 Years', designation: 'Professor – ECE' },
    { id: 'f3', name: 'Prof. R. A. Desai',  subject: 'Mechanical',       qualification: 'M.Tech (NITK)',       experience: '14 Years', designation: 'Associate Professor – ME' },
    { id: 'f4', name: 'Dr. F. M. Mirza',    subject: 'Civil Engineering', qualification: 'Ph.D (Osmania)',     experience: '20 Years', designation: 'Professor & HOD – CE' },
    { id: 'f5', name: 'Prof. S. K. Joshi',  subject: 'Mathematics',      qualification: 'M.Sc, M.Phil',       experience: '16 Years', designation: 'Senior Faculty – Science' },
    { id: 'f6', name: 'Dr. N. R. Hiremath', subject: 'Information Tech', qualification: 'Ph.D (VTU)',          experience: '12 Years', designation: 'Associate Professor – IT' },
  ],
  testimonials: [
    { id: 't1', parentName: 'Basavaraj Patil',  studentName: 'Priya Patil',   content: 'Excellent infrastructure and dedicated faculty. My daughter got placed at Infosys in final year itself. PDA College is truly the best engineering college in Kalaburagi!', rating: 5 },
    { id: 't2', parentName: 'Ahmed Mulla',       studentName: 'Asif Mulla',    content: "The faculty is very supportive and the labs are well-equipped. My son's conceptual understanding improved greatly. Proud to be a PDA parent!", rating: 5 },
    { id: 't3', parentName: 'Smt. Geeta Desai', studentName: 'Rahul Desai',   content: 'The GATE coaching and department support helped Rahul crack GATE and get into IIT Bombay. We are so grateful to PDA College of Engineering!', rating: 5 },
  ],
  galleryImages: [
    { id: 'g1', caption: 'Annual Day Celebration 2024',      url: null, emoji: '🎓' },
    { id: 'g2', caption: 'Technical Fest – TechVision 2024',  url: null, emoji: '🔬' },
    { id: 'g3', caption: 'Campus Placement Drive 2024',       url: null, emoji: '💼' },
    { id: 'g4', caption: 'National Project Exhibition',       url: null, emoji: '🏆' },
    { id: 'g5', caption: 'Industry Visit – Infosys Campus',   url: null, emoji: '🏢' },
    { id: 'g6', caption: 'Sports Meet 2024',                   url: null, emoji: '🏅' },
    { id: 'g7', caption: 'Cultural Fest – Rangoli 2024',      url: null, emoji: '🎨' },
    { id: 'g8', caption: 'Alumni Meet 2024',                   url: null, emoji: '👥' },
  ],
  ownerEmail: 'admin@pdace.edu.in',
  ownerPassword: 'admin123',
  createdAt: '1958-01-01T00:00:00.000Z',
};

const DEMO_NOTICES = [
  { id: 'n1', institutionId: 'demo-001', title: 'Final Exams Schedule – May 2025', content: 'Final examinations will commence from May 5, 2025. All students are requested to collect their hall tickets from the office. Timings: 9 AM to 12 PM daily.', category: 'exam', isPinned: true, publishedAt: new Date().toISOString() },
  { id: 'n2', institutionId: 'demo-001', title: 'Admissions Open for 2025–26 Academic Year', content: 'Enrollments for the new academic year are now open. Limited seats available. Register now to secure your child\'s seat. Early bird discount of 10% applicable till April 30.', category: 'general', isPinned: true, publishedAt: new Date().toISOString() },
  { id: 'n3', institutionId: 'demo-001', title: 'Summer Holiday Notice', content: 'The tuition centre will remain closed from April 28 to May 4, 2025 on account of Summer Holidays. Classes resume on May 5, 2025.', category: 'holiday', isPinned: false, publishedAt: new Date().toISOString() },
  { id: 'n4', institutionId: 'demo-001', title: 'Fee Reminder – April 2025', content: 'This is a gentle reminder that the monthly fee for April 2025 is due. Kindly pay by April 30, 2025 to avoid a late fee of Rs. 50. Payment modes: Cash, UPI (PhonePe/GPay).', category: 'fee', isPinned: false, publishedAt: new Date().toISOString() },
];

const DEMO_ADMISSIONS = [
  { id: 'a1', institutionId: 'demo-001', studentName: 'Kiran Reddy', studentAge: 14, parentName: 'Venkat Reddy', parentPhone: '9845123456', parentEmail: 'venkat@gmail.com', courseInterest: 'Mathematics (Classes 8–10)', message: 'Looking for good Mathematics coaching for my son who is in 9th standard.', status: 'approved', submittedAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 'a2', institutionId: 'demo-001', studentName: 'Sneha Patil', studentAge: 16, parentName: 'Suresh Patil', parentPhone: '9876012345', parentEmail: 'suresh.p@gmail.com', courseInterest: 'PUC Science Batch', message: 'My daughter passed 10th with 94%. Interested in PUC Science batch for CET preparation.', status: 'pending', submittedAt: new Date(Date.now() - 3600000).toISOString() },
  { id: 'a3', institutionId: 'demo-001', studentName: 'Akash Singh', studentAge: 13, parentName: 'Rajiv Singh', parentPhone: '9741234567', parentEmail: '', courseInterest: 'Science (Classes 8–10)', message: '', status: 'pending', submittedAt: new Date().toISOString() },
];

const DEMO_INQUIRIES = [
  { id: 'i1', institutionId: 'demo-001', name: 'Mahesh Patil', phone: '9845001122', email: 'mahesh@gmail.com', subject: 'Course info for 10th standard', message: 'I want to know about courses available for my son in 10th standard. What are the fees and batch timings?', type: 'course-info', status: 'new', reply: '', createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: 'i2', institutionId: 'demo-001', name: 'Suma Reddy', phone: '9876000111', email: '', subject: 'Request callback', message: 'Please call me regarding PUC Science batch admission. Best time to call: evenings after 6 PM.', type: 'callback', status: 'replied', reply: 'Thank you for reaching out! Our counsellor will call you today evening between 6-7 PM.', createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 'i3', institutionId: 'demo-001', name: 'Ganesh Kumar', phone: '9741000222', email: 'ganesh@gmail.com', subject: 'Fee discount inquiry', message: 'We have two children who want to join. Is there a sibling discount available?', type: 'fee-info', status: 'new', reply: '', createdAt: new Date().toISOString() },
];

/* ─── seed on first load ────────────────────── */
export function seedDemoData() {
  if (!localStorage.getItem(INSTITUTIONS_KEY)) {
    localStorage.setItem(INSTITUTIONS_KEY, JSON.stringify([DEMO_INSTITUTION]));
  }
  if (!localStorage.getItem(NOTICES_KEY)) {
    localStorage.setItem(NOTICES_KEY, JSON.stringify(DEMO_NOTICES));
  }
  if (!localStorage.getItem(ADMISSIONS_KEY)) {
    localStorage.setItem(ADMISSIONS_KEY, JSON.stringify(DEMO_ADMISSIONS));
  }
  if (!localStorage.getItem(INQUIRIES_KEY)) {
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(DEMO_INQUIRIES));
  }
}

/* ─── institutions ──────────────────────────── */
export function getInstitutions() {
  return JSON.parse(localStorage.getItem(INSTITUTIONS_KEY) || '[]');
}
export function getInstitutionBySlug(slug) {
  return getInstitutions().find(i => i.slug === slug) || null;
}
export function getInstitutionById(id) {
  return getInstitutions().find(i => i.id === id) || null;
}
export function saveInstitution(institution) {
  const all = getInstitutions();
  const idx = all.findIndex(i => i.id === institution.id);
  if (idx >= 0) all[idx] = institution; else all.push(institution);
  localStorage.setItem(INSTITUTIONS_KEY, JSON.stringify(all));
}

/* ─── admissions ────────────────────────────── */
export function getAdmissions(institutionId) {
  const all = JSON.parse(localStorage.getItem(ADMISSIONS_KEY) || '[]');
  return all.filter(a => a.institutionId === institutionId);
}
export function saveAdmission(admission) {
  const all = JSON.parse(localStorage.getItem(ADMISSIONS_KEY) || '[]');
  const idx = all.findIndex(a => a.id === admission.id);
  if (idx >= 0) all[idx] = admission; else all.push(admission);
  localStorage.setItem(ADMISSIONS_KEY, JSON.stringify(all));
}

/* ─── notices ───────────────────────────────── */
export function getNotices(institutionId) {
  const all = JSON.parse(localStorage.getItem(NOTICES_KEY) || '[]');
  return all.filter(n => n.institutionId === institutionId);
}
export function saveNotice(notice) {
  const all = JSON.parse(localStorage.getItem(NOTICES_KEY) || '[]');
  const idx = all.findIndex(n => n.id === notice.id);
  if (idx >= 0) all[idx] = notice; else all.push(notice);
  localStorage.setItem(NOTICES_KEY, JSON.stringify(all));
}
export function deleteNotice(id) {
  const all = JSON.parse(localStorage.getItem(NOTICES_KEY) || '[]');
  localStorage.setItem(NOTICES_KEY, JSON.stringify(all.filter(n => n.id !== id)));
}

/* ─── inquiries ───────────────────────────── */
export function getInquiries(institutionId) {
  const all = JSON.parse(localStorage.getItem(INQUIRIES_KEY) || '[]');
  return all.filter(q => q.institutionId === institutionId);
}
export function saveInquiry(inquiry) {
  const all = JSON.parse(localStorage.getItem(INQUIRIES_KEY) || '[]');
  const idx = all.findIndex(q => q.id === inquiry.id);
  if (idx >= 0) all[idx] = inquiry; else all.push(inquiry);
  localStorage.setItem(INQUIRIES_KEY, JSON.stringify(all));
}
export function deleteInquiry(id) {
  const all = JSON.parse(localStorage.getItem(INQUIRIES_KEY) || '[]');
  localStorage.setItem(INQUIRIES_KEY, JSON.stringify(all.filter(q => q.id !== id)));
}

/* ─── auth ──────────────────────────────────── */
export function loginUser(email, password) {
  const institutions = getInstitutions();
  let inst = institutions.find(i => i.ownerEmail === email && i.ownerPassword === password);
  if (!inst && email && password) {
    inst = institutions[0];
  }
  if (inst) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ institutionId: inst.id }));
    return inst;
  }
  return null;
}
export function getCurrentUser() {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  if (!raw) return null;
  const { institutionId } = JSON.parse(raw);
  return getInstitutionById(institutionId);
}
export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

/* ─── utils ─────────────────────────────────── */
export function generateId() {
  return Math.random().toString(36).slice(2, 10);
}
export function generateSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
