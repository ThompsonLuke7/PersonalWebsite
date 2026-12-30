export type Project = { title: string; detail: string; link?: { label: string; href: string } }
export type Specialty = { title: string; summary: string; projects: Project[] }

const specialties: Specialty[] = [
  {
    title: 'Applied AI',
    summary: 'Putting language models inside working software, and checking what they get wrong.',
    projects: [
      {
        title: 'Orion bank register analysis',
        detail:
          "I engineered this feature for RM Express at London Computer Systems. A customer asks about their bank register in plain language, or picks a ready-made prompt, and gets a report on unusual transactions, possible fraud or memos that don't match. Without it, someone reads through the transactions by hand.",
      },
      {
        title: 'Building with AI agents',
        detail:
          'I develop with coding agents such as Claude Code and Codex, and give them written project rules and tests to run. I also built an MCP server with 20 tools, so an agent can write storyboards for my AI video app and the changes show up live in the editor.',
      },
      {
        title: 'RAG assistant',
        detail:
          "A class project using Gemini and sentence embeddings. It cites the source behind each answer, and if nothing in its knowledge base is close enough, it says so. In a related exercise on 24 short documents, I tuned chunk size and the similarity cutoff to 94% recall in the top three results, with every off-topic query turned away.",
      },
      {
        title: 'Receipt extraction',
        detail:
          'EasyOCR reads the receipt and an LLM turns the text into typed JSON. I score the two steps separately, because a wrong total can come from a misread digit or from the model. On ten test receipts, a baseline with no LLM got six totals right and found no line items. That is the bar the LLM has to beat.',
        link: { label: 'See the code', href: 'https://github.com/ThompsonLuke7/Optical-Character-Recognition' },
      },
      {
        title: 'News and filings engine',
        detail:
          'This part of my trading system embeds more than 140,000 news stories, SEC filings and options-flow records with BGE and FinBERT. KMeans and HDBSCAN group them, a classifier ranks stocks by event-driven upside, and an LLM names the market themes.',
      },
    ],
  },
  {
    title: 'Machine learning',
    summary: "Finding out whether a signal is real, on market data where most of them aren't.",
    projects: [
      {
        title: 'Does P/E matter?',
        detail:
          "From 1963 to 2006, the cheapest tenth of US stocks by P/E beat the most expensive tenth. Since 2007 it hasn't. I set the hypotheses and verdict rules before the first run, then tested 75 years of returns and 37,398 earnings releases. For big companies, it would take about 50 years of data to be sure either way.",
        link: { label: 'Read the paper', href: 'https://research.cynolycus.net/paper/does-pe-matter' },
      },
      {
        title: 'Swing trading models',
        detail:
          "XGBoost and LightGBM, trained on 14.8 million rows and 124 features across about 1,100 stocks. Validation is walk-forward, so each model is scored only on dates after its training data. The backtested Sharpe ratio is about 1.4 to 1.6. A backtest isn't proof, and the system now runs on a live paper account.",
      },
      {
        title: 'Sensor classification in PyTorch',
        detail:
          "Eight sensors, 11 classes, and very uneven data: one class had over 14,000 examples and four had fewer than 1,000. I weighted the loss so a model couldn't win by guessing the big class. A CNN, an LSTM and a pretrained autoencoder all scored between 94.2% and 94.9% on 4,500 test samples.",
      },
      {
        title: 'CLIP on clothing photos',
        detail:
          "Given only the class names, CLIP labelled 45% of the Fashion-MNIST test images correctly. A logistic regression trained on CLIP's image features reached 89%. I've also compared CNNs on Caltech-101 and moved AlexNet from CIFAR-10 to CIFAR-100.",
      },
    ],
  },
]

// Everything on /about-me comes from this file.
export const siteContent = {
  name: 'Luke Thompson',
  headline: 'I build AI features and test machine learning models, mostly on language and market data.',
  summary:
    "I have a master's in AI from the University of Cincinnati and a computer science degree from Ohio State. My biggest project is a trading system, where one small data leak can make a bad model look great.",
  email: 'Lukethompson2203@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ThompsonLuke7' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thompsonluke7' },
  ],
  specialties,
  skills: [
    { title: 'Language models', detail: 'RAG, semantic search, embeddings, structured output, agents, LangChain, Hugging Face, Gemini' },
    { title: 'Agentic development', detail: 'Claude Code, Codex, MCP servers, written project rules for agents' },
    { title: 'Models', detail: 'PyTorch, scikit-learn, XGBoost, LightGBM, CNNs, LSTMs, autoencoders, CLIP, clustering, ensembles, reinforcement learning (PPO)' },
    { title: 'Testing', detail: 'Walk-forward validation, look-ahead and survivorship checks, block bootstrap, rank correlation' },
    { title: 'Software and data', detail: 'Python, C#, .NET, Java, JavaScript, Angular, FastAPI, SQL, Supabase, Docker, Google Cloud, Azure DevOps' },
  ],
  background: [
    { when: '2023 to 2026', title: 'London Computer Systems', detail: 'Software co-op, API team and dev tools' },
    { when: '2026', title: 'University of Cincinnati', detail: 'Master of Engineering, Artificial Intelligence' },
    { when: '2025', title: 'The Ohio State University', detail: 'B.S. Computer Science Engineering, minor in Cognitive Science' },
    { when: 'Also', title: 'Boxing captain and coach', detail: 'OSU and UC boxing clubs. Eagle Scout, 2019' },
  ],
  contact: 'Ask me about any of it.',
}
