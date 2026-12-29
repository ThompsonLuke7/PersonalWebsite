export type Proof = { title: string; detail: string; link?: { label: string; href: string } }
export type Offer = { title: string; promise: string; proof: Proof[] }

const offers: Offer[] = [
  {
    title: 'Applied AI engineering',
    promise: 'I can take an AI feature from an idea to something customers use.',
    proof: [
      {
        title: 'An AI feature for bank registers',
        detail:
          'At London Computer Systems I engineered Orion bank register analysis for RM Express. Customers ask about their register in plain language and get a written report on unusual transactions, possible fraud and inconsistent memos.',
      },
      {
        title: 'A trading platform running live',
        detail:
          'My MEng capstone trades on a live paper account. It covers nightly data pipelines, GPU training and several models working together, in more than 500 modules.',
      },
      {
        title: 'A language pipeline over 140,000 records',
        detail:
          'It embeds news, SEC filings and options flow with BGE and FinBERT, clusters them, and uses an LLM to name the market themes it finds.',
      },
    ],
  },
  {
    title: 'Machine learning research',
    promise: 'I can design a fair test, and I report the answer even when it is no.',
    proof: [
      {
        title: 'Does P/E matter?',
        detail:
          'A published study of 75 years of US stock data and 37,398 earnings releases. Low P/E beat high P/E from 1963 to 2006, but not since 2007.',
        link: { label: 'Read the paper', href: 'https://research.cynolycus.net/paper/does-pe-matter' },
      },
      {
        title: 'Models checked against look-ahead bias',
        detail:
          'I validated XGBoost and LightGBM models walk-forward on 14.8 million rows and 124 features, across about 1,100 stocks. The backtested Sharpe ratio was roughly 1.4 to 1.6.',
      },
      {
        title: 'Deep learning in PyTorch',
        detail:
          'I benchmarked CNNs on Caltech-101, transferred AlexNet from CIFAR-10 to CIFAR-100, and classified 11 classes of imbalanced sensor data with a 1D CNN.',
      },
    ],
  },
]

// Everything on /about-me comes from this file.
export const siteContent = {
  name: 'Luke Thompson',
  headline: 'I train machine learning models, test them hard, and ship them in software people use.',
  summary:
    "I'm a machine learning engineer in Cincinnati with a master's in AI. I'm looking for a role in applied AI engineering or machine learning research, local or remote.",
  email: 'Lukethompson2203@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thompsonluke7' },
    { label: 'GitHub', href: 'https://github.com/ThompsonLuke7' },
  ],
  offers,
  skills: [
    { title: 'Modeling', detail: 'PyTorch, scikit-learn, XGBoost, LightGBM, reinforcement learning (PPO), time series, ensembles' },
    { title: 'Language and LLMs', detail: 'LLM features, agents, LangChain, Hugging Face, embeddings, FinBERT, clustering' },
    { title: 'Software', detail: 'Python, C#, .NET, Java, JavaScript, Angular, FastAPI' },
    { title: 'Data and delivery', detail: 'SQL, MySQL, Supabase, Docker, Google Cloud, Git, Azure DevOps, CI/CD' },
  ],
  background: [
    { when: '2023 to 2026', title: 'London Computer Systems', detail: 'Software co-op, API team and dev tools' },
    { when: '2026', title: 'University of Cincinnati', detail: 'Master of Engineering, Artificial Intelligence. GPA 3.81' },
    { when: '2025', title: 'The Ohio State University', detail: 'B.S. Computer Science Engineering, minor in Cognitive Science' },
    { when: 'Also', title: 'Boxing captain and coach', detail: 'OSU and UC boxing clubs. Eagle Scout, 2019' },
  ],
  contact: 'Hiring for applied AI or ML research?',
}
