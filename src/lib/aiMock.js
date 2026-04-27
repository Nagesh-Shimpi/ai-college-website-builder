// Mock AI content generator — realistic outputs, no API key needed
const aboutTemplates = [
  (d) => `${d.name} is a premier educational institution located in ${d.city}, ${d.state}. Established with a vision to provide quality education, we have been empowering students with knowledge, skills, and confidence to excel academically and in life. Our dedicated faculty, structured curriculum, and student-friendly environment make us the most trusted coaching centre in the region.`,
  (d) => `Welcome to ${d.name} — where every student's potential is nurtured and celebrated. Situated in ${d.city}, our institution has built a reputation for academic excellence through personalized attention, innovative teaching methods, and a supportive learning environment. We are committed to shaping bright futures through quality education.`,
  (d) => `${d.name} stands as a beacon of quality education in ${d.city}. We believe that every child has unique abilities, and our experienced faculty work tirelessly to bring out the best in each student. With a focus on conceptual clarity, regular assessments, and individual mentoring, we have consistently delivered outstanding results year after year.`,
];

const taglineTemplates = [
  'Where Excellence Meets Education',
  'Empowering Students, Shaping Futures',
  'Building Tomorrow\'s Leaders Today',
  'Quality Education, Guaranteed Results',
  'Your Success is Our Mission',
  'Nurturing Minds, Creating Futures',
];

const noticeTemplates = {
  exam: [
    'Examinations will be conducted as per the schedule shared. Students are advised to prepare thoroughly and report on time. Best of luck!',
    'Mock tests will be held this weekend. All enrolled students must attend. Results will be shared within 24 hours.',
  ],
  holiday: [
    'The institution will remain closed on this date on account of the festive holiday. Regular classes resume the following working day.',
    'Students are reminded that the upcoming holidays have been updated in the academic calendar. Please plan accordingly.',
  ],
  fee: [
    'Monthly fees for this month are now due. Kindly ensure timely payment to avoid a late fee. Pay via cash or UPI for convenience.',
    'This is a friendly reminder regarding outstanding fee payment. Please clear dues at the earliest to continue classes without interruption.',
  ],
  general: [
    'All students and parents are requested to take note of this important announcement from the management. Kindly share with all concerned.',
    'Important update from the institution. For any queries or clarifications, please contact the administration office during working hours.',
  ],
};

let generating = false;

export async function generateAboutText(institutionData) {
  await delay(1500);
  const templates = aboutTemplates;
  const fn = templates[Math.floor(Math.random() * templates.length)];
  return fn(institutionData);
}

export async function generateTagline() {
  await delay(800);
  return taglineTemplates[Math.floor(Math.random() * taglineTemplates.length)];
}

export async function generateNoticeContent(category) {
  await delay(1000);
  const options = noticeTemplates[category] || noticeTemplates.general;
  return options[Math.floor(Math.random() * options.length)];
}

export async function generateChatbotResponse(message, institution) {
  await delay(900);
  const msg = message.toLowerCase();

  if (msg.includes('fee') || msg.includes('fees') || msg.includes('cost') || msg.includes('charge')) {
    const courses = institution.courses.map(c => `${c.name}: ₹${c.fee}/month`).join(', ');
    return `Our fee structure is as follows: ${courses}. For more details or any special discounts, please contact us at ${institution.phone}.`;
  }
  if (msg.includes('timing') || msg.includes('time') || msg.includes('schedule') || msg.includes('hours')) {
    return `Our centre is open ${institution.timings}. Each batch is approximately 1–2 hours long. Contact us for specific batch timings.`;
  }
  if (msg.includes('admission') || msg.includes('enroll') || msg.includes('join') || msg.includes('register')) {
    return `We are currently accepting admissions! You can fill the online admission form on this page, or visit us directly at ${institution.address}. Our team will get back to you within 24 hours.`;
  }
  if (msg.includes('course') || msg.includes('subject') || msg.includes('class')) {
    const courses = institution.courses.map(c => c.name).join(', ');
    return `We offer the following courses: ${courses}. All courses are taught by experienced faculty with regular assessments and personal attention.`;
  }
  if (msg.includes('teacher') || msg.includes('faculty') || msg.includes('staff')) {
    return `Our faculty includes ${institution.faculty.length} experienced educators with specializations in their respective subjects. Each teacher has a minimum of 6 years of teaching experience.`;
  }
  if (msg.includes('location') || msg.includes('address') || msg.includes('where')) {
    return `We are located at: ${institution.address}, ${institution.city}, ${institution.state}. You can contact us at ${institution.phone} for directions.`;
  }
  if (msg.includes('contact') || msg.includes('phone') || msg.includes('number') || msg.includes('call')) {
    return `You can reach us at 📞 ${institution.phone} or ✉️ ${institution.email}. Our office is open ${institution.timings}.`;
  }
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return `Hello! Welcome to ${institution.name}. I'm here to help you with any questions about our courses, fees, admissions, and timings. How can I assist you today?`;
  }
  return `Thank you for your question! For detailed information, please contact us at ${institution.phone} or visit us at ${institution.address}. Our team will be happy to assist you personally.`;
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
