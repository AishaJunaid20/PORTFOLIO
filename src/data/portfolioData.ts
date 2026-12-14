export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  program: string;
  status: string;
  description: string;
}

export interface ExplorationItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export type ProjectCategory =
  | 'All'
  | 'AI & Agents'
  | 'Python & Streamlit'
  | 'Web Development';

export type ProjectVisualTheme =
  | 'security'
  | 'agents'
  | 'robotics'
  | 'directory'
  | 'rhythm'
  | 'music';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  visualTheme: ProjectVisualTheme;
  shortDescription: string;
  overview: string;
  architectureNotes: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  imageUrl?: string;
}

export interface ContactConfig {
  emailLabel: string;
  emailHref: string;
  linkedinLabel: string;
  linkedinHref: string;
  githubLabel: string;
  githubHref: string;
}

export const HERO_DATA = {
  monogram: 'AJ',
  name: 'Aisha Junaid',
  roleTitle: 'AI Engineer | Python Developer | Agentic AI Enthusiast',
  headline: 'Building Intelligent Solutions. Exploring the Future of AI.',
  intro:
    'Focused on practical Artificial Intelligence engineering, Python-based web applications, and emerging agentic systems. Actively building foundational computer science depth alongside hands-on AI and data science training.',
  heroImage: '/src/assets/images/hero_ai_architecture_1797267942740.jpg',
  focusAreas: [
    'Artificial Intelligence Engineering',
    'Agentic AI & Autonomous AI Agents',
    'Python & Streamlit Web Applications',
    'Digital FDEs (Forward Deployed Engineers)',
  ],
};

export const ABOUT_DATA = {
  heading: 'About Me',
  lead: 'Emerging AI Engineer bridging computer science fundamentals with practical intelligent systems.',
  paragraphs: [
    'I am Aisha Junaid, a Computer Science undergraduate (BSCS) at Virtual University of Pakistan, simultaneously advancing my applied engineering capabilities through the Governor Initiative for Artificial Intelligence, Web 3.0 & Metaverse (GIAIC) and Artificial Intelligence & Data Science training at Saylani Mass IT Training (SMIT).',
    'My work centers on Artificial Intelligence Engineering, Python development, and the rapidly evolving landscape of Agentic AI. Rather than treating AI as an abstract concept, I focus on understanding how AI agents, automated workflows, and Digital FDEs (Forward Deployed Engineers) translate modern models into dependable, real-world software.',
    'Through continuous experimentation with Python-based web applications, multi-agent systems, and full-stack web interfaces, I am building a technical foundation aimed at designing practical, maintainable, and intelligent systems.',
  ],
  pillars: [
    {
      label: 'Academic Foundation',
      value: 'BS Computer Science — Virtual University of Pakistan',
    },
    {
      label: 'Specialized Programs',
      value: 'GIAIC & Saylani Mass IT Training (SMIT)',
    },
    {
      label: 'Primary Focus',
      value: 'AI Engineering, Python & Agentic Systems',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-emerging',
    title: 'AI & Emerging Technologies',
    subtitle: 'Core focus areas in intelligent systems and agentic paradigms',
    items: [
      'Artificial Intelligence',
      'Agentic AI',
      'AI Agents',
      'AI Automation',
      'Digital FDEs',
    ],
  },
  {
    id: 'programming-dev',
    title: 'Programming & Development',
    subtitle: 'Core language and interactive application tooling',
    items: [
      'Python',
      'Python-based Web Development',
      'Streamlit',
    ],
  },
  {
    id: 'currently-exploring',
    title: 'Currently Exploring',
    subtitle: 'Active research and hands-on architectural experimentation',
    items: [
      'AI Engineering Frameworks',
      'Agentic Workflows',
      'AI-powered Applications',
      'Advanced AI Development',
    ],
  },
];

export const EDUCATION_JOURNEY: EducationItem[] = [
  {
    id: 'vu-bscs',
    index: '01',
    institution: 'Virtual University of Pakistan',
    program: 'Bachelor of Science in Computer Science (BSCS)',
    status: 'Currently Enrolled',
    description:
      'Building formal foundations in computer science theory, algorithms, data structures, software engineering principles, and systems thinking.',
  },
  {
    id: 'giaic',
    index: '02',
    institution: 'GIAIC',
    program: 'Governor Initiative for Artificial Intelligence, Web 3.0 & Metaverse',
    status: 'Enrolled & Active',
    description:
      'Engaging with modern AI engineering curricula, cloud-native thinking, and next-generation intelligent software architecture.',
  },
  {
    id: 'smit',
    index: '03',
    institution: 'Saylani Mass IT Training (SMIT)',
    program: 'Artificial Intelligence and Data Science',
    status: 'Currently Enrolled',
    description:
      'Developing practical fluency in Python programming, data science workflows, and applied artificial intelligence concepts.',
  },
];

export const TECHNICAL_EXPLORATIONS: ExplorationItem[] = [
  {
    id: 'python-web',
    index: '01',
    title: 'Python-Based Website & App Development',
    description:
      'Building clean, interactive web interfaces and functional prototypes in Python using modern frameworks such as Streamlit.',
  },
  {
    id: 'agentic-solutions',
    index: '02',
    title: 'Exploring & Developing Agentic AI Solutions',
    description:
      'Investigating multi-step reasoning, tool-use patterns, and structured agent workflows for dependable task execution.',
  },
  {
    id: 'ai-agents',
    index: '03',
    title: 'Learning to Build and Work with AI Agents',
    description:
      'Studying how autonomous and semi-autonomous agents coordinate context, memory, and external actions.',
  },
  {
    id: 'digital-fdes',
    index: '04',
    title: 'Understanding Digital FDEs & AI-Driven Workflows',
    description:
      'Exploring Forward Deployed Engineering approaches for tailoring AI systems into practical operational workflows.',
  },
  {
    id: 'practical-ai',
    index: '05',
    title: 'Practical Applications of Artificial Intelligence',
    description:
      'Translating emerging AI capabilities into focused, human-centered tools that solve concrete everyday problems.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'securemate-ai',
    index: '01',
    title: 'SecureMate AI',
    subtitle: 'Personal Digital Safety Agent',
    category: 'AI & Agents',
    visualTheme: 'security',
    shortDescription:
      'A Streamlit-based digital safety agent powered by Google Gemini 2.5 Pro that analyzes suspicious messages or URLs for scams and phishing, explains cybersecurity terms simply, and shares actionable protection tips.',
    overview:
      'SecureMate AI is a smart personal digital safety assistant built with Python, Streamlit, and Google Gemini AI. Designed to help everyday users navigate online threats confidently, it evaluates suspicious messages and links in real time, breaks down complex cybersecurity terminology into plain language, and provides practical security guidance.',
    architectureNotes:
      'Built on Python 3.10+ and Streamlit with Google Gemini 2.5 Pro handling scam detection, phishing pattern evaluation, and clear educational explanations.',
    highlights: [
      'Scam Analyzer for detecting suspicious messages and URLs',
      'Cyber Term Explainer translating security concepts clearly',
      'Actionable Security Tips for password safety and phishing defense',
    ],
    technologies: ['Python', 'Streamlit', 'Gemini 2.5 Pro', 'Cybersecurity AI'],
    githubUrl: 'https://github.com/AishaJunaid20/-SecureMate-AI',
    liveDemoUrl: 'https://securemateaai-aj.streamlit.app/',
  },
  {
    id: 'console-support-agent',
    index: '02',
    title: 'Console Support Agent System',
    subtitle: 'Multi-Agent Gemini Support Architecture',
    category: 'AI & Agents',
    visualTheme: 'agents',
    shortDescription:
      'A Gemini-powered console support system simulating real customer service through a multi-agent triage architecture, Pydantic user context, conditional tool execution, and output guardrails.',
    overview:
      'This project models an intelligent customer support workflow using coordinated specialist agents—Triage, Billing, Tech, and General—powered by the Google Gemini API. A central triage agent routes inquiries dynamically to the right specialist while enforcing strict Pydantic user context and conditional tool access.',
    architectureNotes:
      'Implements smart agent-to-agent handoffs, Pydantic-validated context (name, premium tier, issue type), gated custom tools like refund() and restart_service(), and output guardrails.',
    highlights: [
      'Multi-agent routing across Triage, Billing, Tech, and General agents',
      'Pydantic-modeled user context and conditional custom tool execution',
      'Built-in output guardrails to keep responses professional and consistent',
    ],
    technologies: ['Python', 'Multi-Agent Systems', 'Gemini API', 'Pydantic'],
    githubUrl: 'https://github.com/AishaJunaid20/console_support_agent',
    liveDemoUrl: '',
  },
  {
    id: 'ai-book-hackathon',
    index: '03',
    title: 'Physical AI & Humanoid Robotics',
    subtitle: 'Interactive Technical Course & Retrieval Platform',
    category: 'AI & Agents',
    visualTheme: 'robotics',
    shortDescription:
      'An interactive technical book and learning platform covering Physical AI and Humanoid Robotics, built with Docusaurus, React, and a Python retrieval backend.',
    overview:
      'Created for an AI Book Hackathon, this platform delivers structured curriculum chapters, technical documentation, and blog content focused on Physical AI and Humanoid Robotics, paired with a Python retrieval layer for intelligent content lookup.',
    architectureNotes:
      'Combines a Docusaurus/React static site deployed on Vercel with Python retrieval scripts (retrieval.py) and modular backend support for structured knowledge access.',
    highlights: [
      'Structured course documentation and chapter-based learning layout',
      'Python retrieval pipeline for querying course material',
      'Responsive web deployment built with Docusaurus and React',
    ],
    technologies: ['Python', 'Docusaurus', 'React', 'RAG Retrieval'],
    githubUrl: 'https://github.com/AishaJunaid20/AI_Book_Hackathon',
    liveDemoUrl: 'https://ai-book-hackathon-wheat.vercel.app/',
  },
  {
    id: 'rozgarlink-app',
    index: '04',
    title: 'RozgarLink',
    subtitle: 'Local Job Finder for Skilled Workers',
    category: 'Python & Streamlit',
    visualTheme: 'directory',
    shortDescription:
      'An interactive Python and Streamlit web application connecting skilled workers across Pakistan with local opportunities through skill-and-city search and OOP-structured JSON persistence.',
    overview:
      'RozgarLink bridges the visibility gap for skilled tradespeople such as electricians, plumbers, and tailors. Workers can log in, register their skills, city, and contact details, search other workers by trade and location, and manage their directory listing directly from any browser.',
    architectureNotes:
      'Engineered in Python and Streamlit using Object-Oriented Programming—centered on a dedicated DataManager class encapsulating JSON-backed worker registration, querying, and deletion.',
    highlights: [
      'Worker profile registration with skill, city, and contact information',
      'Instant filtering and discovery by trade category and city',
      'Clean OOP DataManager architecture backed by structured JSON storage',
    ],
    technologies: ['Python', 'Streamlit', 'OOP', 'JSON Storage'],
    githubUrl: 'https://github.com/AishaJunaid20/Rozgaar_App',
    liveDemoUrl: 'https://rozgarappbyaishajunaid.streamlit.app/',
  },
  {
    id: 'shuffle-web',
    index: '05',
    title: 'Shuffle',
    subtitle: 'Learn Bass Together Community Platform',
    category: 'Web Development',
    visualTheme: 'rhythm',
    shortDescription:
      'A multi-page responsive web platform for couples learning bass guitar together, featuring dedicated pages for workshops, rhythm and technique blog guides, about, and contact.',
    overview:
      'Shuffle is a clean, multi-page community website designed around collaborative music learning. It includes structured editorial pages—Home, About, Workshops, Bass Blog, and Contact—delivering technique stories, rhythm theory, and workshop schedules.',
    architectureNotes:
      'Built with semantic multi-page HTML, modular CSS stylesheets, custom JavaScript interactions, and deployed on Vercel.',
    highlights: [
      'Multi-page architecture covering Home, About, Workshops, Blog, and Contact',
      'Editorial blog layout with technique guides and rhythm theory articles',
      'Responsive front-end styling and live Vercel deployment',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/AishaJunaid20/Shuffle',
    liveDemoUrl: 'https://shuffle-navy.vercel.app/blog.html',
  },
  {
    id: 'purple-chorus',
    index: '06',
    title: 'Purple Chorus',
    subtitle: 'Offline Music Discovery Web Experience',
    category: 'Web Development',
    visualTheme: 'music',
    shortDescription:
      'A modern music web experience crafted for exploring and enjoying music offline anytime, complete with dedicated informational and terms of service pages.',
    overview:
      'Purple Chorus presents a streamlined digital music interface focused on offline listening and music discovery. Built with clean front-end architecture, it pairs curated visual styling with structured supporting documentation pages.',
    architectureNotes:
      'Developed with HTML, CSS, and client-side web assets, structured for clean navigation and hosted live on Vercel.',
    highlights: [
      'Focused interface for offline music discovery and playback',
      'Clean supporting documentation including Terms of Service page',
      'Fast static delivery via Vercel',
    ],
    technologies: ['HTML5', 'CSS3', 'Web Design', 'Vercel'],
    githubUrl: 'https://github.com/AishaJunaid20/Purple-Chorus',
    liveDemoUrl: 'https://purplechorus01.vercel.app/terms.html',
  },
];

export const CONTACT_DATA: ContactConfig = {
  emailLabel: 'aishajunaid351@gmail.com',
  emailHref: 'mailto:aishajunaid351@gmail.com',
  linkedinLabel: 'linkedin.com/in/aisha-junaid-8a99412ba',
  linkedinHref: 'https://www.linkedin.com/in/aisha-junaid-8a99412ba/',
  githubLabel: 'github.com/AishaJunaid20',
  githubHref: 'https://github.com/AishaJunaid20',
};

export const FOOTER_DATA = {
  name: 'Aisha Junaid',
  title: 'AI Engineer | Python Developer',
  tagline: 'Building intelligent solutions and exploring the future of Agentic AI.',
  copyright: `© ${new Date().getFullYear()} Aisha Junaid. All rights reserved.`,
};
