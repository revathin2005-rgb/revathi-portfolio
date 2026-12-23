// ─────────────────────────────────────────────────────────────
//  EDIT YOUR PORTFOLIO HERE. All text and links live in this file.
//  Photo : add  src/assets/photo.jpg   (or .jpeg / .png / .webp)
//  Resume: add  src/assets/resume.pdf
//  Then rebuild (or just push to GitHub if Vercel is connected).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Revathi N',
  initials: 'RN',
  subtitle: 'Computer Science Engineering Student | Full Stack Developer',
  intro:
    'I build web applications from the interface to the database, using React, Node.js, Express and MongoDB. I am currently studying Computer Science and Engineering with a focus on AI & ML.',
  email: 'revathin2005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/revathinagaiyan',
  github: 'https://github.com/revathin2005-rgb',
  resumeFileName: 'Revathi_N_Resume.pdf',
}

export const navLinks = ['Home', 'About', 'Skills', 'Education', 'Projects', 'Resume', 'Contact']

export const about = {
  paragraphs: [
    'My journey in computing started with a Diploma in Computer Science Engineering at Apollo Polytechnic College, which gave me a practical foundation. I am now pursuing a B.E. in Computer Science and Engineering (AI & ML) at Prathyusha Engineering College.',
    'I enjoy full stack development: designing a clean interface, writing the server logic behind it, and storing data properly. Alongside that, my degree is taking me further into Artificial Intelligence and Machine Learning.',
  ],
  highlights: [
    { title: 'Frontend', text: 'Responsive interfaces with HTML5, CSS3, JavaScript and React.js.' },
    { title: 'Backend', text: 'Server-side applications and APIs with Node.js, Express.js and MongoDB.' },
    { title: 'AI & ML', text: 'My B.E. specialisation, with Python in my toolkit.' },
  ],
}

export const skillGroups = [
  { title: 'Languages & Markup', skills: ['Python', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'Frameworks & Database', skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB'] },
  { title: 'Tools', skills: ['Git', 'GitHub'] },
]

export const education = [
  {
    degree: 'B.E. Computer Science and Engineering (AI & ML)',
    school: 'Prathyusha Engineering College',
    badge: 'Expected 2028',
    current: true,
  },
  {
    degree: 'Diploma in Computer Science Engineering',
    school: 'Apollo Polytechnic College',
    badge: 'Score: 86%',
  },
]

// To add a project, copy one block. `links` may be empty; only real URLs go here.
// `art` picks the illustration: 'waste' | 'shop' | 'money' | 'tasks'.
// To use your own screenshot instead, set  image: '<imported image>'.
export const projects = [
  {
    title: 'Smart Waste Management System',
    category: 'Smart city',
    art: 'waste',
    description: 'A web application where public users report garbage issues. Admins receive the reports, manage them and update the collection status.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Web App', 'Public & Admin Roles', 'Report Management', 'Status Tracking'],
    links: [{ label: 'Live Demo', url: 'https://smart-waste-management-lilac.vercel.app/admin' }, { label: 'GitHub', url: 'https://github.com/revathin2005-rgb/smart-waste-management' }],
  },
  {
    title: 'ShopEase – E-commerce Website',
    category: 'Web application',
    art: 'shop',
    description: 'A React e-commerce application that uses the Fake Store API for product data, React Router for navigation and Context API for cart management.',
    tags: ['React.js', 'Fake Store API', 'React Router', 'Context API'],
    links: [{ label: 'Live Demo', url: 'https://e-commerce-mu-lac-57.vercel.app/' }],
  },
  {
    title: 'MoneyMate – Income & Expense Tracker',
    category: 'Personal finance',
    art: 'money',
    description: 'A personal finance tracker for income and expenses, which saves the records in the browser using LocalStorage.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    links: [{ label: 'Live Demo', url: 'https://revathin2005-rgb.github.io/income-expansive-tracker/' }],
  },
  {
    title: 'Task Management System',
    category: 'Backend only',
    art: 'tasks',
    description: 'A REST API for task management, built with Node.js, Express.js and MongoDB. It has no frontend; the link opens the tasks endpoint.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'REST API'],
    note: 'The free server may take a little while to respond the first time.',
    links: [{ label: 'Backend API', url: 'https://task-management-system-kd2a.onrender.com/api/tasks' }],
  },
]
