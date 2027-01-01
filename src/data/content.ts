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
    label: 'estimated hours saved annually by replacing a manual COBOL workflow with a web application.',
  },
  {
    value: '80%',
    unit: '',
    label: 'perfect-score rate in a pilot of the XR patient simulation with 15 nursing students.',
  },
  {
    value: '10+',
    unit: '',
    label: 'student developers in XR at Arkansas, an organization I founded and lead.',
  },
  {
    value: '3.85',
    unit: 'GPA',
    label: 'while pursuing Honors Computer Science and a Mathematics minor.',
  },
]

export interface Project {
  title: string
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
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    title: 'Collar Scholars Web Portal',
    status: 'Live',
    meta: 'Nov 2024 – Present',
    summary:
      'A role-based portal for a University of Arkansas organization that raises future service dogs.',
    points: [
      'Coordinates schedules, feedback workflows and operations across three distinct user roles.',
      'Admin interface lets non-technical officers update live content without a code deployment.',
    ],
    tech: ['Vue.js', 'TypeScript', 'Vuetify', 'Supabase', 'Vercel'],
    photo: 'collar-scholars',
    photoAlt: 'Home page of the Collar Scholars website, showing service dogs in holiday bandanas',
    photoHint: 'A screenshot of the Collar Scholars portal',
    tone: 'blue',
    links: [
      { label: 'Visit the live site', href: 'https://collar-scholars-website.vercel.app' },
      {
        label: 'View source code',
        href: 'https://github.com/collegeboundcaleb/collar-scholars-website',
      },
    ],
  },
  {
    title: 'Canine Companions RAG',
    status: 'Live',
    meta: '2026 – Present',
    summary:
      'An independent retrieval-augmented generation application that answers questions from public Canine Companions pages with verifiable citations.',
    points: [
      'Uses SHA-256 incremental indexing to embed changed pages only and prune removed content automatically.',
      'Validates citation IDs against retrieved chunks and refuses unrelated questions before generation.',
      'Includes an offline pytest suite, evaluation benchmarks, CI, and a scheduled content sync.',
    ],
    tech: ['Python', 'Gemini', 'Supabase', 'pgvector', 'Streamlit', 'pytest'],
    photo: 'canine-rag',
    photoAlt: 'GitHub project preview for the Canine Companions RAG application',
    photoHint: 'A screenshot of the Canine Companions RAG application',
    tone: 'blue',
    links: [
      { label: 'Open the live demo', href: 'https://canine-rag.streamlit.app/' },
      { label: 'View source code', href: 'https://github.com/collegeboundcaleb/canine-rag' },
    ],
  },
  {
    title: 'XR Medical Simulation',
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
          'Develop full-stack C# APIs and Vue.js applications that replace legacy COBOL and ASP systems used by the enterprise database team.',
        ],
      },
      {
        title: 'Software Engineer, Intern',
        dates: 'Jun 2026 – Jul 2026',
        points: [
          'Built C# and ADO.NET REST APIs to process bulk operational data and enforce data integrity across mainframe records and DB2.',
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
          'Build conversational agents and real-time XR systems in C# and Unity.',
          'Evaluated network latency and teleoperation architectures to set performance and software requirements for remote ultrasound human-robot collaboration.',
          'Led cross-functional pilot studies with 15 Eleanor Mann School of Nursing students.',
        ],
      },
    ],
  },
]

export const strengths = [
  {
    title: 'Production experience',
    body: 'I have built and maintained tools for student organizations, ArcBest business users, and applied research teams.',
  },
  {
    title: 'Legacy system migration',
    body: 'I replace COBOL and ASP workflows with C# and Vue applications while preserving data integrity and operational requirements.',
  },
  {
    title: 'Technical leadership',
    body: 'As founder of XR at Arkansas, I plan workshops, guide project teams, and coordinate work across technical disciplines.',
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
