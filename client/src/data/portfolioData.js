export const personalInfo = {
  name: 'Siddharth',
  fullName: 'Siddharth Keshari',
  role: 'Full Stack Developer',
  taglines: [
    'Full Stack Developer',
    'React.js Enthusiast',
    'AI & ML Explorer',
    'Problem Solver',
    'Open Source Contributor',
  ],
  email: 'siddharthkeshari1234@gmail.com',
  phone: '+91-7355653984',
  linkedin: 'https://linkedin.com/in/siddharth73',
  github: 'https://github.com/Sidd67',
  leetcode: 'https://leetcode.com/u/Sidd5565/',
  location: 'Prayagraj, Uttar Pradesh',
  bio: `I'm a passionate Full Stack Developer and B.Tech CSE student with hands-on experience in building scalable web applications and AI-powered solutions. I love turning complex problems into elegant, user-friendly experiences. Currently exploring the intersection of web development and artificial intelligence.`,
  resumeUrl: '/resume.pdf',
}

export const skills = {
  languages: [
    { name: 'Java', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'JavaScript', level: 88 },
  ],
  frontend: [
    { name: 'React.js', level: 90 },
    { name: 'HTML5 / CSS3', level: 92 },
    { name: 'Tailwind CSS', level: 85 },
    { name: 'Bootstrap', level: 83 },
  ],
  backend: [
    { name: 'Node.js', level: 80 },
    { name: 'Express.js', level: 78 },
    { name: 'REST APIs', level: 85 },
  ],
  database: [
    { name: 'MongoDB', level: 78 },
    { name: 'Firebase', level: 72 },
    { name: 'SQL', level: 80 },
  ],
  tools: [
    { name: 'GitHub', icon: 'github' },
    { name: 'Power BI', icon: 'chart' },
    { name: 'Excel', icon: 'table' },
    { name: 'OOP & DSA', icon: 'code' },
    { name: 'OpenCV', icon: 'eye' },
    { name: 'Pandas / NumPy', icon: 'layers' },
    { name: 'Scikit-learn', icon: 'cpu' },
    { name: 'DBMS', icon: 'database' },
  ],
}

export const projects = [
  {
    id: 1,
    title: 'Shopping Hub',
    subtitle: 'eCommerce Application',
    description: 'A fully functional multi-page eCommerce app built with React.js featuring reusable components, dynamic cart management, product filtering, and a seamless user experience.',
    tech: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Sidd67/shopping-hub',
    live: '#',
    color: 'from-indigo-500 to-purple-600',
    icon: '🛒',
  },
  {
    id: 2,
    title: 'Bank Management System',
    subtitle: 'ATM Simulator',
    description: 'A console-based banking system simulating ATM functionality with OOP principles, user authentication, transaction history, and modular design using Core Java and SQL.',
    tech: ['Core Java', 'OOP', 'SQL', 'JDBC'],
    github: 'https://github.com/Sidd67/-Bank-Management-System',
    live: null,
    color: 'from-blue-500 to-cyan-500',
    icon: '🏦',
  },
  {
    id: 3,
    title: 'Smart Expense Tracker',
    subtitle: 'React CRUD App',
    description: 'A feature-rich expense management app with CRUD operations, dynamic state management, category-based filtering, persistent local storage, and visual expense charts.',
    tech: ['React.js', 'LocalStorage', 'CSS', 'Chart.js'],
    github: 'https://github.com/Sidd67',
    live: '#',
    color: 'from-green-500 to-teal-500',
    icon: '💰',
  },
  {
    id: 4,
    title: 'Facial Emotion Detection',
    subtitle: 'Deep Learning & Computer Vision',
    description: 'Real-time facial emotion recognition using MTCNN for face detection and a deep learning model. Achieves live webcam-based emotion classification with OpenCV integration.',
    tech: ['Python', 'OpenCV', 'MTCNN', 'TensorFlow', 'NumPy'],
    github: 'https://github.com/Sidd67/Real-time-Facial-Emotion-Recognition-using-Deep-Learning',
    live: null,
    color: 'from-pink-500 to-rose-500',
    icon: '🤖',
  },
]

export const experience = [
  {
    id: 1,
    role: 'Artificial Intelligence Intern',
    company: 'Edunet Foundation',
    subtitle: 'Microsoft AICTE Internship',
    period: 'Apr 2024 – May 2024',
    location: 'Remote',
    description: [
      'Trained machine learning models and performed comprehensive data preprocessing pipelines.',
      'Implemented regression and classification models with detailed evaluation metrics.',
      'Applied industry-standard ML workflows using Scikit-learn, Pandas, and NumPy.',
    ],
    color: 'from-indigo-500 to-purple-600',
    icon: '🧠',
  },
  {
    id: 2,
    role: 'Web Development Intern',
    company: 'Glowlogics Solution',
    subtitle: 'Frontend Development',
    period: 'Aug 2025 – Oct 2025',
    location: 'Remote',
    description: [
      'Designed and implemented responsive UI using HTML, CSS, and JavaScript.',
      'Improved layout consistency and ensured cross-browser compatibility.',
      'Collaborated with senior developers to enhance user experience.',
    ],
    color: 'from-blue-500 to-cyan-500',
    icon: '💻',
  },
]

export const certificates = [
  { name: 'Oracle Java Foundations', issuer: 'Coursera', icon: '☕', color: 'from-orange-400 to-red-500' },
  { name: 'Machine Learning', issuer: 'Simplilearn', icon: '🤖', color: 'from-blue-400 to-cyan-500' },
  { name: 'Google Data Analytics', issuer: 'Coursera', icon: '📊', color: 'from-green-400 to-teal-500' },
  { name: 'Microsoft Copilot', issuer: 'Skill Nation', icon: '🪟', color: 'from-sky-400 to-blue-600' },
  { name: 'HTML Fundamentals', issuer: 'Udemy', icon: '🌐', color: 'from-purple-400 to-pink-500' },
  { name: 'Python for Beginners', issuer: 'NPTEL', icon: '🐍', color: 'from-yellow-400 to-green-500' },
  { name: 'Git & GitHub Certification', issuer: 'Udemy', icon: '🔧', color: 'from-gray-400 to-gray-600' },
  { name: 'TCS CodeVita Round 2 Qualifier', issuer: 'TCS (Global Rank: 1,360)', icon: '🏆', color: 'from-amber-400 to-orange-500' },
  { name: 'IBM Dev Day AI Hackathon', issuer: 'IBM', icon: '🏅', color: 'from-blue-500 to-indigo-600' },
  { name: 'Tiny Fish Hackathon Participant', issuer: 'Hackathon', icon: '🐟', color: 'from-teal-400 to-cyan-600' },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'United Institute of Technology',
    location: 'Prayagraj, UP',
    period: 'Nov 2023 – Present',
    icon: '🎓',
  },
  {
    degree: 'Diploma, Computer Science & Engineering',
    institution: 'Government Polytechnic Chopan Sonebhadra',
    location: 'Sonebhadra, UP',
    period: 'Nov 2020 – Jun 2023',
    icon: '📚',
  },
]
