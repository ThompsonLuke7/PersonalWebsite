export type FeaturedProject = {
  name: string
  category: string
  description: string
  stack: string[]
}

export const GITHUB_USERNAME = 'ThompsonLuke7'

// Put project/repository names here in the order they should appear.
// Repositories not listed here keep their GitHub update order after these.
export const PROJECT_ORDER = ['CynolycusBot', 'OCR']

// Add repo names here to hide them from the projects grid.
export const EXCLUDED_REPOS = new Set(['ThompsonLuke7'])

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'AI Trading System',
    category: 'MACHINE LEARNING',
    description:
      'Multi-model ML trading platform running live on a paper account, spanning intraday, swing, and HTF strategies. 500+ modules, 120K+ lines. XGBoost and LightGBM trained on a 14.8M-row matrix, an NLP catalyst engine over 140K+ news and SEC filings, HDBSCAN theme discovery, Sharpe around 1.4 to 1.6.',
    stack: ['Python', 'PyTorch', 'XGBoost', 'LightGBM', 'FinBERT', 'HDBSCAN'],
  },
  {
    name: 'Orion Bank Register AI',
    category: 'NLP / PRODUCT',
    description:
      'Customer-facing AI feature shipped in production: natural-language and prompt-chip querying of bank registers, generating summary reports for unusual transactions, potential fraud, and memo inconsistencies. Built on .NET with CI/CD and Agile delivery.',
    stack: ['C#', '.NET', 'LLMs', 'Azure DevOps'],
  },
  {
    name: 'Deep Learning Portfolio',
    category: 'DEEP LEARNING',
    description:
      'PyTorch research portfolio spanning CNN benchmarks on Caltech-101, AlexNet transfer learning, 1D CNNs for 11-class multivariate sensor classification with inverse-frequency weighting, RNN/LSTM models, and convolutional autoencoders built from scratch.',
    stack: ['PyTorch', 'Python', 'NumPy', 'Pandas'],
  },
]

export const siteContent = {
  nav: {
    name: 'LUKE THOMPSON',
    links: [
      { label: 'ALL SITES', href: '/' },
      { label: 'WORK', href: '#work' },
      { label: 'ABOUT', href: '#about' },
      { label: 'CONTACT', href: '#contact' },
    ],
    resumeLabel: 'RESUME ↓',
  },
  hero: {
    availability: 'AVAILABLE FOR OPPORTUNITIES',
    headingLead: 'Knowledge is',
    headingAccent: 'Power',
    description: {
      beforeInformation: "A new resource has been discovered; today's success is determined by access to ",
      information: 'information',
      betweenHighlights: ', the spread of which was accelerated by the likes of the printing press, the internet, and now ',
      llms: 'LLMs',
      afterLlms: '.',
    },
    viewProjects: 'VIEW PROJECTS ↓',
    github: 'GITHUB',
    resume: 'RESUME ↓',
    screenReaderDescription: 'Luke Thompson, machine learning engineer and software developer.',
  },
  focus: {
    label: 'CURRENT FOCUS',
    items: [
      { title: 'AI Trading Platform', description: 'MEng capstone. Demo coming soon!' },
      {
        title: 'MEng in Artificial Intelligence',
        description:
          'University of Cincinnati, focused on reinforcement learning, deep learning, and ML systems. GPA 3.81.',
      },
    ],
    location: 'CINCINNATI, OH',
    availability: 'REMOTE READY',
  },
  work: {
    eyebrow: '01 / SELECTED WORK',
    heading: 'Recent builds',
    viewAll: 'VIEW ALL ON GITHUB ↗',
    syncing: 'SYNCING GITHUB REPOSITORIES…',
    unavailable: 'GITHUB SYNC UNAVAILABLE. SHOWING FEATURED PROJECTS.',
    noUsername: 'GITHUB SYNC READY. ADD A USERNAME TO DISPLAY LIVE PUBLIC REPOSITORIES.',
  },
  about: {
    eyebrow: '02 / ABOUT',
    portraitAlt: 'Luke Thompson',
    portraitCaption: 'LUKE THOMPSON / CINCINNATI, OH',
    heading: "Hi, I'm Luke, a machine learning engineer and applied AI scientist.",
    description:
      'A Master of Engineering in AI from the University of Cincinnati and The Ohio State Computer Science Engineering graduate with a Cognitive Science minor. Four years of co-op experience delivering production software, including a natural-language bank register AI feature built on .NET, Angular, and Agile CI/CD pipelines: the kind of stack enterprise teams actually run.',
    skills: [
      { title: 'ML & AI', detail: 'PyTorch · scikit-learn · LangChain · Agents · LLMs · Gen AI' },
      { title: 'ENGINEERING', detail: 'Python · C# · .NET · JavaScript · FastAPI · SQL · Docker' },
      { title: 'SYSTEMS', detail: 'MySQL · Google Cloud Platform · Git · CI/CD · API Design · Time-Series · NLP' },
    ],
  },
  contact: {
    eyebrow: '03 / CONTACT',
    heading: 'Ready to build something that matters?',
    email: 'LUKETHOMPSON2203@GMAIL.COM',
    emailCopied: 'EMAIL COPIED',
    links: [
      { label: 'LINKEDIN ↗', href: 'https://www.linkedin.com/in/thompsonluke7' },
      { label: 'GITHUB ↗', href: `https://github.com/${GITHUB_USERNAME}` },
      { label: 'RESUME ↓', href: 'resume' },
    ],
  },
} as const

export function sortByProjectOrder<T extends { name: string }>(projects: T[]) {
  const order = new Map(PROJECT_ORDER.map((name, index) => [name.toLowerCase(), index]))
  return [...projects].sort((a, b) => {
    const aIndex = order.get(a.name.toLowerCase()) ?? Number.MAX_SAFE_INTEGER
    const bIndex = order.get(b.name.toLowerCase()) ?? Number.MAX_SAFE_INTEGER
    return aIndex - bIndex
  })
}
