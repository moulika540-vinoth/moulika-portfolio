// Edit this file to update your portfolio.
export const person = {
  name: 'V. Moulika',
  title: 'Aspiring AI & Data Science Developer',
  intro: "I'm a passionate Artificial Intelligence and Data Science student interested in developing creative solutions using programming, web technologies and data-driven approaches. I enjoy building applications, exploring new technologies and continuously improving my technical skills.",
  about: "I'm currently pursuing my B.Tech in Artificial Intelligence and Data Science at Prathyusha Engineering College. I enjoy learning new technologies, building web applications and improving my programming skills. I am interested in Artificial Intelligence, Data Science, Web Development and Full Stack Development. My goal is to become a skilled developer and build useful real-world applications.",
  email: 'moulika540@gmail.com',
  github: 'https://github.com/moulika540-vinoth',
  linkedin: 'https://www.linkedin.com/in/moulika-v-308086355/',
  photo: '/profile.jpg',
  resume: '/resume.pdf', // set to '' if you remove the file
}

export const education = [
  ['Degree', 'B.Tech, Artificial Intelligence and Data Science'],
  ['College', 'Prathyusha Engineering College'],
  ['Academic year', 'III Year'],
  ['Duration', '2024–2028'],
  ['Expected graduation', '2028'],
  ['Location', 'India'],
]

export const skills = {
  'Programming and web development': ['Python', 'HTML', 'CSS', 'JavaScript', 'React.js'],
  'Backend and database': ['Node.js', 'Express.js', 'MongoDB'],
  'AI and data science': ['Artificial Intelligence', 'Data Science', 'Machine Learning fundamentals', 'ANN fundamentals', 'Streamlit'],
  'Developer tools': ['Git', 'GitHub', 'VS Code', 'Postman'],
}

const gh = person.github + '/'
// Leave github or demo as '' to hide that button.
export const projects = [
  { name: 'Income & Expense Tracker', icon: '₹',
    text: 'A simple web application for tracking income and expenses, monitoring transactions and managing personal finances through an easy-to-use interface.',
    tags: ['HTML', 'CSS', 'JavaScript'], github: gh + 'income-expense-tracker',
    demo: 'https://moulika540-vinoth.github.io/income-expense-tracker/' },
  { name: 'ShopEasy: E-Commerce Storefront', icon: '🛍️',
    text: 'A modern e-commerce storefront developed to provide users with an attractive shopping interface and an organized way to explore products.',
    tags: ['React', 'Vite', 'React Router', 'Context API', 'CSS', 'Fake Store API'], github: gh + 'E-Commerce-Storefront',
    demo: 'https://ecommerce-storefront-advanced.onrender.com' },
  { name: 'Task Management System', icon: '✅',
    text: 'A task management application developed to create, organize, update and manage daily tasks through a backend API and database.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API'], github: gh + '--Task-Management-System',
    demo: 'https://task-management-system-dekg.onrender.com' },
  { name: 'Student Stress Level Prediction Using ANN', icon: '🧠',
    text: 'An academic project focused on predicting student stress levels using Artificial Neural Networks and data-driven techniques.',
    tags: ['Python', 'Artificial Neural Networks'], github: '', demo: '' },
  { name: 'Research Graph AI', icon: '🕸️',
    text: 'An AI-based project developed using Streamlit to explore research-related information through an interactive application.',
    tags: ['Python', 'Streamlit'], github: '', demo: '' },
  { name: 'Smart Study Planner', icon: '📚',
    text: 'A capstone project designed to help students organize their study activities and manage their learning schedules through a web-based application.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: gh + 'capstone-project',
    demo: 'https://capstone-project-1-y4y2.onrender.com/' },
]

// Sections appear only when you add items.
export const internships = []   // { title: 'Role, Company', detail: 'Dates and work', link: '' }
export const certificates = []  // { title: 'Name', detail: 'Issuer, year', link: '/assets/cert.pdf' }
