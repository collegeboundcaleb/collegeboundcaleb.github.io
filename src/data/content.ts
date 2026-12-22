// All the words on the site live here. Edit this file to update the page.

export const profile = {
  name: 'Caleb Carpenter',
  email: 'caleb.carpenter.swe@gmail.com',
  linkedin: 'https://www.linkedin.com/in/caleb-carpenter-software',
  github: 'https://github.com/collegeboundcaleb',
  resume: '/Caleb_Carpenter_Resume.pdf',
}

export const stats = [
  {
    value: '~150',
    unit: 'hours',
    label: 'saved for business users every year by the web app I built to replace a manual COBOL workflow.',
  },
  {
    value: '80%',
    unit: '',
    label: 'perfect exam score rate that my XR patient simulation work contributed to, piloted with 15 nursing students.',
  },
  {
    value: '10+',
    unit: '',
    label: 'student developers in XR at Arkansas, the organization I founded and lead.',
  },
  {
    value: '3.85',
    unit: 'GPA',
    label: 'in Honors Computer Science with a Mathematics minor.',
  },
]

export interface Project {
  title: string
  headline: string
  status: string
  meta: string
  summary: string
  points: string[]
  tech: string[]
  /** File name (without extension) looked up in src/assets/photos */
  photo: string
  photoAlt: string
  photoHint: string
  tone: 'accent' | 'ink' | 'forest' | 'blue'
  link?: { label: string; href: string }
}

export const projects: Project[] = [
  {
    title: 'Collar Scholars Web Portal',
    headline: 'A student club runs on it.',
    status: 'Live',
    meta: 'Nov 2024 – Present',
    summary:
      'A mobile-responsive, role-based portal for a University of Arkansas organization that raises future service dogs.',
    points: [
      'Coordinates schedules, feedback workflows and operations across three distinct user roles.',
      'Admin interface lets non-technical officers update live content without a code deployment.',
    ],
    tech: ['Vue.js', 'TypeScript', 'Vuetify', 'Supabase', 'Vercel'],
    photo: 'collar-scholars',
    photoAlt: 'Home page of the Collar Scholars website, showing service dogs in holiday bandanas',
    photoHint: 'A screenshot of the Collar Scholars portal',
    tone: 'blue',
    link: { label: 'Visit the live site', href: 'https://collar-scholars-website.vercel.app' },
  },
  {
    title: 'Hurricane Express Driver App',
    headline: 'Built for people on the road.',
    status: 'In progress',
    meta: 'Capstone · Team of 6',
    summary:
      'A mobile app that connects drivers, paired with a web portal for the people who manage it.',
    points: [
      'Drivers see their statistics, post to a forum, message other drivers and earn company merch.',
      'Web admins upload reports, manage driver stats and cash out merch for drivers.',
    ],
    tech: ['React Native', 'Mobile', 'Web portal'],
    photo: 'hurricane-express',
    photoAlt: 'The Hurricane Express driver app',
    photoHint: 'App screenshots or a team photo (check with your client first)',
    tone: 'ink',
  },
  {
    title: 'XR Medical Simulation',
    headline: 'Practice before the real patient.',
    status: 'Research',
    meta: 'I³R · Feb 2025 – Present',
    summary:
      'An immersive XR simulation where nursing students build clinical and communication skills with a patient who talks back.',
    points: [
      'Engineered LLM-driven conversational agents for dynamic, real-time patient interactions.',
      'Optimized animation pipelines and spatial tracking to support accurate skill evaluation.',
      'Turned clinical rubrics into software requirements, contributing to a submitted research paper.',
    ],
    tech: ['C#', 'Unity', 'LLMs', 'XR'],
    photo: 'xr-simulation',
    photoAlt: 'Caleb working on the XR medical simulation',
    photoHint: 'You in a headset, or the simulation (check with your lab first)',
    tone: 'forest',
  },
]

export const experience = [
  {
    company: 'ArcBest',
    place: 'Fort Smith, AR',
    roles: [
      {
        title: 'Software Engineer, Part-Time',
        dates: 'Aug 2026 – Present',
        points: [
          'Implement data caching and optimize SQL queries to cut latency between DB2 databases and Vue.js frontends in high-traffic enterprise logistics applications.',
          'Architect full-stack C# API and Vue.js replacements for legacy COBOL and ASP systems used by the enterprise database team.',
        ],
      },
      {
        title: 'Software Engineer, Intern',
        dates: 'Jun 2026 – Jul 2026',
        points: [
          'Engineered C# and ADO.NET REST APIs to securely process bulk operational data and enforce data integrity across mainframe records and DB2, in an agile DevOps workflow.',
          'Replaced a manual COBOL workflow with a C#/.NET and Vue.js application, saving business users about 150 hours a year.',
        ],
      },
    ],
  },
  {
    company: 'Institute for Integrative and Innovative Research (I³R)',
    place: 'Fayetteville, AR',
    roles: [
      {
        title: 'Undergraduate Research Assistant',
        dates: 'Feb 2025 – Present',
        points: [
          'Build LLM-driven conversational agents and real-time XR systems in C# and Unity.',
          'Evaluated network latency and teleoperation architectures to set performance and software requirements for remote ultrasound human-robot collaboration.',
          'Led cross-functional pilot studies with 15 Eleanor Mann School of Nursing students.',
        ],
      },
    ],
  },
]

export const strengths = [
  {
    title: 'I ship to real users.',
    body: 'From a portal a student organization relies on to internal tools at ArcBest, my work gets used.',
  },
  {
    title: 'I modernize with care.',
    body: 'I move legacy COBOL and ASP workflows to C# and Vue while protecting the data behind them.',
  },
  {
    title: 'I lead and listen.',
    body: 'I founded XR at Arkansas, run its workshops, and have turned nursing rubrics into software requirements.',
  },
]

export const skills = [
  {
    group: 'Languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'C++', 'Python', 'Java', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & simulation',
    items: ['.NET Framework', 'ADO.NET', 'Vue.js', 'Vuetify', 'React Native', 'Unity', 'OpenXR', 'Vuforia'],
  },
  {
    group: 'Systems, tools & data',
    items: ['REST APIs', 'DB2', 'Supabase', 'Git', 'GitHub', 'DevOps', 'Linux', 'OpenAPI', 'Swagger', 'LLMs', 'Vercel'],
  },
]
