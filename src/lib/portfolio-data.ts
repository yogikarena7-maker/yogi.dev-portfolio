export const profile = {
  name: 'Yogi Karena',
  role: 'Native Android architect & software developer',
  email: 'yogikarena7@gmail.com',
  location: 'Rajkot, Gujarat, India',
  github: 'https://github.com/yogikarena7-maker',
  linkedin: 'https://www.linkedin.com/in/yogi-karena-7b4467430',
}

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Terminal', href: '#terminal' },
]

export const stats = [
  {
    value: 7.36,
    decimals: 2,
    suffix: '/10',
    label: 'CGPA in BCA (Semesters 1 to 4, Saurashtra University)',
  },
  {
    value: 94.99,
    decimals: 2,
    suffix: '%ile',
    label: 'in HSC (12th Board Examination, 85% overall)',
  },
  {
    value: 100,
    decimals: 0,
    suffix: '+',
    label: 'test registrations handled seamlessly in UniVibe',
  },
]

export type Project = {
  slug: string
  number: string
  eyebrow: string
  title: string
  subtitle?: string
  description: string
  image: string
  alt: string
  url: string
  displayUrl: string
  repo?: string
  tags: string[]
  featured?: boolean
  deepDive?: { summary: string; body: string }
}

export const projects: Project[] = [
  {
    slug: 'zenda',
    number: '01',
    eyebrow: 'Flagship Android & AI engineering · 2024',
    title: 'Zenda Remastered',
    subtitle: 'AI smart agenda & email assistant',
    description:
      'A native Android app (Kotlin, Jetpack Compose, Material 3, Room) with a custom “Kinetic Obsidian” design language. Gemini Flash parses natural-language agenda requests with multi-model failover and exponential backoff, and an email assistant triages Gmail and drafts contextual replies across 4 selectable tones. The companion site hosts the verified v1.0 release APK.',
    image: '/images/projects/zenda-ai.jpg',
    alt: 'Zenda landing page with the headline “Just say it. Zenda plans it.” and a Download APK button',
    url: 'https://zenda-yk.netlify.app',
    displayUrl: 'zenda-yk.netlify.app',
    repo: 'https://github.com/yogikarena7-maker/Agenda-app',
    tags: ['Kotlin', 'Jetpack Compose', 'Gemini Flash', 'Google OAuth2', 'Room'],
    featured: true,
    deepDive: {
      summary: 'Inside the Zenda security & Gemini AI architecture',
      body: 'OAuth2 refresh tokens are hardware-bound using Android Keystore and EncryptedSharedPreferences. Prompts employ structured JSON output schema enforcement, automatic multi-model failover with exponential backoff on quota limits, and mandatory human-in-the-loop email review to prevent accidental automated outbound sends.',
    },
  },
  {
    slug: 'univibe',
    number: '02',
    eyebrow: 'Backend & relational architecture · 2024',
    title: 'UniVibe',
    subtitle: 'College event management system',
    description:
      'A PHP/MySQL portal that eliminated manual paper registrations for campus events, with session-based authentication and instant attendance exports. Built over an 8-table normalized schema with strict prepared statements for SQL injection prevention. Cut attendance tracking from 10 minutes to under 1 minute across 100+ verified test registrations.',
    image: '/images/projects/univibe-campus.jpg',
    alt: 'Campus Events home page titled “Smart Campus Event Hub” with event stats and a digital pass preview',
    url: 'http://yogi.free.je',
    displayUrl: 'yogi.free.je',
    repo: 'https://github.com/yogikarena7-maker/univibe',
    tags: ['PHP', 'MySQL', '8-table schema', 'Prepared statements', 'Sessions'],
    featured: true,
  },
  {
    slug: 'weather',
    number: '03',
    eyebrow: 'REST API & geolocation',
    title: 'Best Weather App',
    description:
      'Real-time conditions worldwide. Search a city for temperature, humidity, wind, feels-like and visibility in a glass interface.',
    image: '/images/projects/weather-app.jpg',
    alt: 'Weather app showing 4°C and clear sky in New Jersey on an orange gradient glass card',
    url: 'https://bestweatherappyk.netlify.app',
    displayUrl: 'bestweatherappyk.netlify.app',
    tags: ['REST API', 'Geolocation'],
  },
  {
    slug: 'coin-flip',
    number: '04',
    eyebrow: '3D CSS & Web Audio API',
    title: 'Flip A Coin 3D',
    description:
      'An interactive 3D coin toss with heads and tails counters and a running history of recent flips.',
    image: '/images/projects/coin-flip.jpg',
    alt: 'Coin Flip app showing a gold coin that landed on tails with heads and tails counters',
    url: 'https://flipacoinyk.netlify.app',
    displayUrl: 'flipacoinyk.netlify.app',
    tags: ['3D CSS', 'Web Audio API'],
  },
  {
    slug: 'weather-check',
    number: '05',
    eyebrow: 'City search & live conditions',
    title: 'Weather Check',
    description:
      'The earlier weather build: search a city and read its temperature, humidity and wind speed at a glance.',
    image: '/images/projects/weather-check.jpg',
    alt: 'Weather Check app showing 22°C in New York with humidity and wind speed',
    url: 'https://weathercheckyk.netlify.app',
    displayUrl: 'weathercheckyk.netlify.app',
    tags: ['City search', 'Live conditions'],
  },
]

export const disciplines = [
  {
    id: 'android',
    label: 'Android',
    eyebrow: 'Native Android architecture',
    title: 'Build with native precision.',
    body: 'Native mobile experiences require uncompromising architectural discipline. I build with Kotlin, declarative Jetpack Compose UI, Room persistence with Kotlin Flow, Coroutines for asynchronous work, and Android Keystore for token defense.',
    strengths: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'Room DAO & Entities',
      'MVVM',
      'Coroutines',
      'Keystore',
      'WorkManager',
    ],
    link: {
      label: 'Inspect Zenda Remastered source',
      href: 'https://github.com/yogikarena7-maker/Agenda-app',
    },
  },
  {
    id: 'ai',
    label: 'AI & APIs',
    eyebrow: 'AI systems & secure APIs',
    title: 'Integrate intelligence safely.',
    body: 'AI integrations must be grounded by robust error boundaries and strict credential handling. Using Gemini Flash with structured parsing, multi-model failover, and mandatory human verification ensures safety across Gmail and Google Calendar workflows.',
    strengths: [
      'Gemini Flash',
      'Gmail API',
      'Google Calendar API',
      'Google OAuth 2.0',
      'EncryptedSharedPreferences',
      'Human-in-the-loop',
    ],
    link: { label: 'View AI project features', href: '#work' },
  },
  {
    id: 'fullstack',
    label: 'Full-Stack',
    eyebrow: 'Backend & database integrity',
    title: 'Design for zero-leak reliability.',
    body: 'A resilient frontend is only as solid as the data tier behind it. I design normalized relational schemas with full foreign key constraints, session protection, and prepared statements that guarantee protection against SQL injection.',
    strengths: [
      'MySQL',
      'Room DB',
      'Prepared statements',
      'Query optimization',
      'Offline caching',
      'XAMPP',
    ],
    link: {
      label: 'Inspect UniVibe schema & SQL',
      href: 'https://github.com/yogikarena7-maker/univibe',
    },
  },
]

export const journey = [
  {
    year: '2021',
    title: 'SSC, 10th Board Examination',
    org: 'Gujarat Board',
    body: 'Achieved 91.00 percentile (79%). Established a core foundation in mathematics, analytical reasoning, and computer science basics.',
    badge: '91.00 percentile · 79%',
    commit: 'chore(ssc): 91.00 percentile, 79%',
  },
  {
    year: '2023',
    title: 'HSC, 12th Board Examination',
    org: 'Gujarat Board',
    body: 'Achieved 94.99 percentile (85%). Dedicated focus on advanced problem solving, algorithm design, and structured computing.',
    badge: '94.99 percentile · 85%',
    commit: 'feat(hsc): 94.99 percentile, 85%',
  },
  {
    year: '2024–27',
    title: 'Bachelor of Computer Applications',
    org: 'R.P. Bhalodia College of Commerce & Management, Saurashtra University',
    body: 'Completed Semester 5 with CGPA 7.36 / 10 (up to Semester 4). Architected Zenda Remastered and UniVibe during coursework.',
    badge: 'CGPA 7.36 / 10 · Semester 5 completed',
    commit: 'feat(bca): semester 5 complete, CGPA 7.36/10',
  },
  {
    year: 'Today',
    title: 'Immediate availability for software internships',
    org: 'Open to opportunities',
    body: 'Actively seeking full-time software engineering and Android development internship roles. Ready to deliver verified code on day one.',
    badge: 'Immediate start · Full-time internship',
    commit: 'feat: open to full-time software internships',
  },
  {
    year: 'Next',
    title: 'Production impact & scaled architecture',
    org: 'The next chapter',
    body: 'Joining an engineering team to build resilient Android applications, secure AI capabilities, and scalable full-stack software.',
    commit: 'wip: production impact & scaled architecture',
  },
]

export const skillGroups = [
  {
    key: 'languages',
    eyebrow: 'Core proficiency',
    title: 'Languages',
    note: 'Clean syntax, type safety, and modern standards.',
    skills: [
      'Kotlin',
      'PHP',
      'JavaScript (ES6+)',
      'SQL',
      'TypeScript',
      'HTML5 / CSS3',
      'Python (basic)',
    ],
  },
  {
    key: 'android',
    eyebrow: 'Mobile ecosystem',
    title: 'Android Ecosystem',
    note: 'Native UI, asynchronous pipelines, and local caching.',
    skills: [
      'Jetpack Compose',
      'Material 3',
      'Room (DAO, Entities, Flow)',
      'MVVM Architecture',
      'Kotlin Coroutines',
      'LiveData',
      'AlarmManager',
      'WorkManager',
    ],
  },
  {
    key: 'ai_security',
    eyebrow: 'Intelligence & defense',
    title: 'AI, APIs & Security',
    note: 'Secure integrations with hardware-backed encryption.',
    skills: [
      'Gemini Flash API',
      'Gmail API',
      'Google Calendar API',
      'Google OAuth 2.0',
      'Android Keystore',
      'EncryptedSharedPreferences',
      'Human-in-the-loop review',
      'Prepared Statements',
    ],
  },
  {
    key: 'data',
    eyebrow: 'Data systems',
    title: 'Databases & Backend',
    note: 'Relational integrity, zero CDN reliance, sub-second query speed.',
    skills: [
      'MySQL (8-table normalized)',
      'Room Database',
      'Query Optimization',
      'Offline-First Caching',
      'Session Management',
    ],
  },
  {
    key: 'tools',
    eyebrow: 'Developer toolchain',
    title: 'Tools & DevOps',
    note: 'Version control, build automation, and deployment.',
    skills: [
      'Android Studio',
      'Gradle (Kotlin DSL)',
      'Git & GitHub',
      'VS Code',
      'XAMPP',
      'Netlify',
      'APK Packaging & Signing',
    ],
  },
]

export const workflow = [
  'Architect data flow (MVVM + Room Entities & DAO)',
  'Compose reactive UI (Material 3 & Kinetic Obsidian)',
  'Ship verified release APK with Keystore hardening',
]
