// ============================================================
// EDIT THIS FILE to update your portfolio. No other file needs changes.
// Leave a URL as '' and the matching link is hidden or shown as "coming soon".
// ============================================================

export const profile = {
  name: 'Shivani Nyalakonda',
  headline: 'Aspiring Software Developer | AI & ML Enthusiast',
  intro:
    'I build software and machine learning projects, from a swarm-intelligence traffic system to explainable fraud detection. Final-year B.Tech student looking for Software Developer, Java Full Stack and AI/ML Engineer roles.',
  status: 'Open to placement opportunities',
  degree: 'B.Tech, CSE (AI & ML)',
  graduation: '2027',
  seeking: 'Software Developer and AI/ML roles',
  photo: '/assets/profile.jpg', // file lives in public/assets/. Empty shows your initials.
  resumeUrl: '/Shivani_Nyalakonda_Resume.pdf', // file lives in public/ (or use a full https:// link)
  resumeFileName: 'Shivani_Nyalakonda_Resume.pdf', // name used when the PDF is downloaded
}

export const contact = {
  email: 'nyalakondashivanireddy5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shivani-reddy-4aa611290/',
  github: 'https://github.com/shivanireddy1336',
  // Formspree endpoint: the contact form posts here. Clear it to fall back to the visitor's email app.
  formEndpoint: 'https://formspree.io/f/mwlbnzjg',
}

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a final-year B.Tech student specialising in Computer Science with Artificial Intelligence and Machine Learning, graduating in 2027.",
    'I like turning problems into working software, from data structures and algorithms to REST APIs and machine learning models. I learn by building, and I approach each problem by breaking it down, testing ideas and improving the solution step by step.',
    "I'm looking for opportunities where I can grow as a software developer and contribute to real products.",
  ],
  focus: ['Java full stack development', 'Machine learning', 'Explainable AI', 'Generative AI'],
}

export const skills = [
  { title: 'Programming languages', items: ['Java', 'Python', 'C'] },
  { title: 'Frontend development', items: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Database technologies', items: ['SQL', 'DBMS'] },
  { title: 'AI & machine learning', items: ['Machine Learning', 'Generative AI', 'Explainable AI'] },
  { title: 'Developer tools', items: ['VS Code', 'Git', 'GitHub'] },
  { title: 'Core computer science', items: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'REST APIs'] },
]

export const projects = [
  {
    icon: 'route',
    category: 'Final-year major project (in progress)',
    title: 'Hybrid Swarm Intelligence Based Smart Traffic Management and Emergency Vehicle Routing System',
    overview:
      'A software-based smart traffic system that reduces congestion and gives emergency vehicles faster routes. A hybrid of Particle Swarm Optimization (PSO) and Ant Colony Optimization (ACO) drives the decisions: PSO tunes traffic-signal timing, while ACO finds the shortest, least-congested path for ambulances and other emergency vehicles.',
    highlights: [
      'Road network modelled as a graph, with live traffic data from the TomTom API',
      'PSO for traffic-signal timing and ACO for least-congested emergency routes',
      'Flask backend with REST endpoints',
      'Two web interfaces: a Traffic Control Center dashboard and an Emergency Vehicle Navigation screen',
      'YOLO vehicle detection on webcam or uploaded video, with simulated sensors and virtual junctions to test without physical hardware',
    ],
    glance: [
      { label: 'Optimisation', value: 'PSO + ACO hybrid' },
      { label: 'Backend', value: 'Python, Flask, REST APIs' },
      { label: 'Traffic data', value: 'TomTom Traffic API' },
      { label: 'Vehicle detection', value: 'YOLO' },
      { label: 'Interfaces', value: 'Traffic Control Center, Emergency Vehicle Navigation' },
    ],
    tech: ['Python', 'Flask', 'REST APIs', 'TomTom API', 'YOLO', 'PSO', 'ACO', 'Graph Algorithms', 'JavaScript'],
    github: '',
    demo: '', // the Live demo button appears only when this is set
  },
  {
    icon: 'shield',
    category: 'Minor project',
    title: 'Fraud Detection Using Explainable AI',
    overview:
      'A fraud detection solution designed, developed and tested on a real-world classification problem. It combines XGBoost, LSTM and Isolation Forest models, handles class imbalance with SMOTE, and uses SHAP and LIME to make every prediction transparent and interpretable.',
    highlights: [
      'XGBoost, LSTM and Isolation Forest models for fraud detection',
      'SMOTE to handle class imbalance in the data',
      'SHAP and LIME to explain model predictions',
      'Interactive Python dashboards to present model performance',
    ],
    glance: [
      { label: 'Problem', value: 'Fraud detection' },
      { label: 'Models', value: 'XGBoost, LSTM, Isolation Forest' },
      { label: 'Class imbalance', value: 'SMOTE' },
      { label: 'Explainability', value: 'SHAP, LIME' },
    ],
    tech: ['Python', 'XGBoost', 'LSTM', 'Isolation Forest', 'SMOTE', 'SHAP', 'LIME'],
    github: '',
    demo: '',
  },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science and Engineering (AI & ML)',
    school: 'Sumathi Reddy Institute of Technology for Women',
    period: '2023 – 2027',
    detail: '', // optional extra line, e.g. CGPA once you want it shown
  },
  {
    degree: 'Intermediate',
    school: 'SR Junior College',
    period: '',
    detail: '',
  },
]

export const certifications = [
  { title: 'Introduction to Modern AI', issuer: 'Cisco Networking Academy', year: '', link: '' },
  { title: 'Introduction to Networks', issuer: 'Cisco Networking Academy', year: '', link: '' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', year: '', link: '' },
  { title: 'Apply AI: Analyze Customer Reviews', issuer: 'Cisco Networking Academy', year: '', link: '' },
  // year: add when you want it shown; link: add a credential URL to show "View certificate"
]
