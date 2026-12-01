/**
 * Central content file for the portfolio.
 *
 * Almost everything shown on the website comes from this file. To update the
 * site (new project, new skill, research progress, achievements, links...),
 * edit the values below and push to GitHub. The site rebuilds automatically.
 *
 * Rule of thumb: only add information that is true and can be verified.
 */

export const site = {
  url: 'https://jahiatislam887.github.io/',
  title: 'Jahiat Islam | Software Engineering & Cybersecurity Portfolio',
  description:
    'Jahiat Islam is a Computer Science and Engineering undergraduate at IIUC with interests in software engineering, web development, machine learning, and cybersecurity research. Explore his projects, skills, education, and research.',
}

export const profile = {
  name: 'Jahiat Islam',
  initials: 'JI',
  headline: 'CSE Undergraduate · Aspiring Software Engineer · Cybersecurity & ML Research',
  tagline: 'Building software. Exploring intelligence. Securing the digital world.',
  intro:
    'Turning ideas into functional software and exploring intelligent solutions for real-world challenges. I study Computer Science and Engineering at IIUC and I am looking for a software engineering internship.',
  location: 'Chattogram, Bangladesh',
  email: 'jahiatislam@gmail.com',
  // Phone is intentionally NOT shown on the website. Set showPhone to true only if you want it public.
  phone: '',
  showPhone: false,
  availability: 'Open to internship opportunities',
  photo: {
    src: 'images/profile.webp',
    srcSet: 'images/profile-480.webp 480w, images/profile-800.webp 800w, images/profile-1200.webp 1200w',
    alt: 'Portrait of Jahiat Islam wearing a navy blazer and white shirt',
    aboutSrc: 'images/about.webp',
    aboutAlt: 'Jahiat Islam smiling, wearing a blue blazer and white shirt',
  },
  socials: {
    github: 'https://github.com/jahiatislam887',
    githubUser: 'jahiatislam887',
    linkedin: 'https://www.linkedin.com/in/jahiat-islam/',
  },
  languages: [
    { name: 'Bangla', level: 'Native' },
    { name: 'English', level: 'Working proficiency' },
  ],
  interests: [
    'Software Engineering',
    'Web Development',
    'Backend Development',
    'Machine Learning',
    'Cybersecurity',
    'Explainable AI',
    'Network Security Research',
  ],
}

export const about = {
  paragraphs: [
    'I am a Computer Science and Engineering undergraduate at International Islamic University Chittagong (IIUC), expected to graduate in 2027. My main interests are software engineering, web development and cybersecurity research.',
    'I work mostly with Python, C, C++, JavaScript and SQL. Through academic projects I have built database-driven web applications with Django, a responsive storefront powered by a custom JSON API, and an ESP32-based smart home system controlled over the Blynk IoT platform.',
    'Alongside coursework, I am doing ongoing undergraduate research on botnet detection, fusing DNS logs and NetFlow data with machine learning and explaining model decisions with SHAP.',
    'I enjoy turning ideas into working software, and I am looking for a software engineering internship where I can contribute to real-world projects and keep growing as a developer.',
  ],
  facts: [
    { label: 'Location', value: 'Chattogram, Bangladesh', icon: 'map' },
    { label: 'Education', value: 'B.Sc. in CSE', icon: 'cap' },
    { label: 'University', value: 'IIUC', icon: 'building' },
    { label: 'Expected graduation', value: '2027', icon: 'calendar' },
    { label: 'Current focus', value: 'Software engineering & cybersecurity research', icon: 'target' },
    { label: 'Availability', value: 'Software engineering internships', icon: 'briefcase' },
  ],
} as const

/** Skill level is only used to mark things honestly ("familiar"). No percentages. */
export type Skill = { name: string; note?: string; icon?: string }
export type SkillGroup = { id: string; title: string; kind: 'core' | 'research' | 'tools'; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    kind: 'core',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cpp' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    kind: 'core',
    skills: [
      { name: 'Django', icon: 'django' },
      { name: 'REST APIs', note: 'Familiar', icon: 'api' },
      { name: 'SQLite', icon: 'sqlite' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    kind: 'core',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'DaisyUI' },
      { name: 'Flowbite' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Research',
    kind: 'research',
    skills: [
      { name: 'XGBoost', icon: 'xgb' },
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'SHAP', icon: 'shap' },
      { name: 'Data Preprocessing' },
      { name: 'Model Evaluation' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    kind: 'tools',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Arduino IDE', icon: 'arduino' },
      { name: 'Blynk IoT', icon: 'blynk' },
    ],
  },
  {
    id: 'cs',
    title: 'Core Computer Science',
    kind: 'core',
    skills: [
      { name: 'Data Structures' },
      { name: 'Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Database Design' },
      { name: 'Software Engineering' },
    ],
  },
]

/** Words for the moving ticker under the skills orbit. */
export const nowTicker = [
  'Now researching: botnet detection with DNS + NetFlow fusion',
  'Explainable AI with SHAP',
  'XGBoost & PyTorch MLP',
  'Django web apps',
  'Open to software engineering internships',
]

export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'IoT'
export type Project = {
  id: string
  title: string
  subtitle: string
  category: ProjectCategory
  categoryLabel: string
  role: string
  summary: string
  description: string
  features: string[]
  tech: string[]
  highlight?: string
  /** Only set links that have been verified. Leave undefined to hide the button. */
  repo?: string
  demo?: string
  /** Visual shown on the card. 'concept' visuals are illustrations, not screenshots. */
  visual: 'hungerfree' | 'wristcraft' | 'smarthome'
}

export const projects: Project[] = [
  {
    id: 'hungerfree',
    title: 'HungerFree',
    subtitle: 'Smart Food Distribution System',
    category: 'Full-Stack',
    categoryLabel: 'Full-Stack Web Development',
    role: 'Team-based academic project contributor',
    summary:
      'A food donation platform connecting donors and recipients, built in support of UN Sustainable Development Goal 2: Zero Hunger.',
    description:
      'Collaborated with a team on a Django web platform designed to connect food donors with people and organisations who need food. Donors list surplus food, recipients request it, and both sides can follow each donation through a tracking workflow backed by a relational database.',
    features: [
      'User authentication',
      'Food donation listings',
      'Food requests',
      'Donation tracking workflows',
      'Database-driven functionality',
    ],
    tech: ['Django', 'Python', 'SQLite', 'Bootstrap'],
    highlight: 'Supports UN SDG 2: Zero Hunger',
    visual: 'hungerfree',
  },
  {
    id: 'wristcraft',
    title: 'WristCraft',
    subtitle: 'Online Watch Store',
    category: 'Frontend',
    categoryLabel: 'Frontend Web Development',
    role: 'Developer',
    summary:
      'A responsive watch shopping interface with products loaded dynamically from a custom JSON API, priced in Bangladeshi Taka.',
    description:
      'Developed a responsive storefront aimed at the Bangladeshi market. Products are fetched from a custom JSON API and rendered as cards. The cart updates totals automatically, applies delivery charges and discounts, and ends in a demo checkout. The checkout is a demonstration only and does not process real payments.',
    features: [
      'Dynamic product loading from a JSON API',
      'Responsive product cards',
      'Shopping cart: add and remove products',
      'Automatic price calculation in BDT (৳)',
      'Delivery charge calculation',
      'Discount functionality',
      'Sliding promotional banners',
      'Demo checkout (no real payments)',
    ],
    tech: ['HTML', 'Tailwind CSS', 'JavaScript', 'JSON API'],
    visual: 'wristcraft',
  },
  {
    id: 'smarthome',
    title: 'Smart Home Automation',
    subtitle: 'IoT Appliance Control System',
    category: 'IoT',
    categoryLabel: 'Internet of Things (IoT)',
    role: 'Developer',
    summary:
      'An ESP32-based home automation system for controlling household appliances remotely, with real-time monitoring through Blynk IoT.',
    description:
      'Built an IoT system where an ESP32 microcontroller switches household appliances and reports their state to the Blynk IoT cloud. The Blynk app acts as a remote control and live dashboard, so appliances can be switched and monitored from a phone.',
    features: [
      'Remote appliance control',
      'ESP32-based automation',
      'Blynk IoT integration',
      'Real-time device monitoring',
      'Smart home connectivity',
    ],
    tech: ['ESP32', 'Blynk IoT', 'Arduino IDE'],
    visual: 'smarthome',
  },
]

export const research = {
  title: 'Multi-Modal Fusion of DNS Logs and NetFlow Data for Botnet Detection with Explainable AI Using SHAP',
  type: 'Undergraduate Cybersecurity Research',
  status: 'Ongoing',
  overview:
    'Investigating DNS and NetFlow feature fusion for botnet detection using machine learning and deep learning models. The research compares early and late fusion approaches with XGBoost and PyTorch MLP models, using host-held-out evaluation and SHAP-based explainability.',
  objectives: [
    'Study whether combining DNS log features with NetFlow traffic features helps detect botnet activity.',
    'Compare early fusion (combining features before training) with late fusion (combining model outputs).',
    'Train and compare XGBoost and PyTorch MLP models on the fused data.',
    'Evaluate on held-out hosts, so models are tested on machines they never saw during training.',
    'Use SHAP to explain which features drive each prediction.',
  ],
  focus: [
    'Botnet Detection',
    'DNS Log Analysis',
    'NetFlow Traffic Analysis',
    'Multi-Modal Feature Fusion',
    'Network Security',
    'Machine Learning',
    'Deep Learning',
    'Explainable AI',
  ],
  tools: [
    'Python',
    'XGBoost',
    'PyTorch',
    'Multilayer Perceptron (MLP)',
    'SHAP',
    'Early Fusion',
    'Late Fusion',
    'Host-Held-Out Evaluation',
    'Data Preprocessing',
    'Model Evaluation',
  ],
  workflow: [
    { id: 'data', title: 'DNS Logs + NetFlow Data', short: 'Two data sources', detail: 'Two views of the same network: DNS query logs show which domains hosts look up, NetFlow records show how hosts exchange traffic.' },
    { id: 'prep', title: 'Collection & Preprocessing', short: 'Clean and align', detail: 'Raw logs are collected, cleaned and aligned so both sources describe the same hosts and time windows.' },
    { id: 'feat', title: 'Feature Engineering', short: 'Describe behaviour', detail: 'Behavioural features are derived from each source so models can learn what normal and botnet traffic look like.' },
    { id: 'fusion', title: 'Early & Late Fusion', short: 'Two strategies', detail: 'Early fusion joins DNS and NetFlow features into one input. Late fusion trains on each source separately and combines the predictions.' },
    { id: 'models', title: 'XGBoost & PyTorch MLP', short: 'Two model families', detail: 'A gradient-boosted tree model (XGBoost) and a neural network (PyTorch multilayer perceptron) are trained for each fusion strategy.' },
    { id: 'eval', title: 'Host-Held-Out Evaluation', short: 'Unseen machines', detail: 'Hosts used for testing are kept out of training entirely, which checks whether a model generalises to machines it has never seen.' },
    { id: 'shap', title: 'SHAP Explainability', short: 'Why a prediction', detail: 'SHAP values show how much each feature pushed a prediction towards botnet or benign, making the models easier to trust and audit.' },
    { id: 'compare', title: 'Comparison & Analysis', short: 'Draw conclusions', detail: 'Fusion strategies and models are compared side by side to understand what each data source contributes.' },
  ],
  directions: [
    'Testing the approach on additional public network-traffic datasets',
    'Exploring other fusion strategies, such as intermediate fusion',
    'Looking at how the approach could work closer to real time',
  ],
  statusNote:
    'This research is in progress. The workflow above describes the planned methodology. No results, metrics or publications are reported yet; they will be added here once the work is complete.',
}

export type EducationItem = {
  degree: string
  institution: string
  period: string
  status?: string
  detail?: string
  grade?: string
  coursework?: string[]
}

export const education: EducationItem[] = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'International Islamic University Chittagong (IIUC)',
    period: '2023 – 2027 (Expected)',
    status: 'Undergraduate · Ongoing',
    coursework: [
      'Data Structures and Algorithms',
      'Database Management Systems',
      'Software Engineering',
      'Computer Networks',
      'Machine Learning',
    ],
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Hazera Taju Degree College',
    period: '2021',
    detail: 'Science',
    grade: 'GPA 4.92 / 5.00',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'CDA Public School & College',
    period: '2019',
    detail: 'Science',
    grade: 'GPA 4.94 / 5.00',
  },
]

/**
 * Achievements, grouped by category. Empty categories are hidden automatically,
 * so add new items to any list below when you have them.
 */
export type Achievement = { title: string; date: string; detail: string; link?: string }
export const achievements: Record<string, Achievement[]> = {
  'Programming Contests': [
    {
      title: 'IIUC Intra-Department Junior Programming Contest',
      date: 'Spring 2024',
      detail: 'Participated as part of a team.',
    },
  ],
  Hackathons: [],
  Certifications: [],
  Workshops: [],
  'Academic Awards': [],
  'Research Publications': [],
}

/**
 * CV settings.
 * - `pages`: images of the CV shown on the site (view only). The phone number
 *   has been removed from these images.
 * - `available`: set to true only if you also want a downloadable PDF at
 *   public/resume/Jahiat_Islam_CV.pdf. While false, no download buttons appear.
 */
export const resume = {
  pages: ['resume/cv-page-1.webp'],
  pageAlt: 'CV of Jahiat Islam (phone number removed)',
  available: false,
  file: 'resume/Jahiat_Islam_CV.pdf',
  highlights: [
    'B.Sc. in CSE at IIUC, 2023 – 2027 (expected)',
    'Ongoing research on botnet detection with DNS + NetFlow fusion and SHAP',
    'Projects in full-stack web, frontend and IoT',
    'Python, C, C++, JavaScript, SQL, Django',
  ],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
