export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  accent: string;
  secondaryAccent: string;
  badge?: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: string[];
  outcome: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  visualType:
    | 'flight'
    | 'chatbot'
    | 'rag'
    | 'voice'
    | 'automation'
    | 'whatsapp'
    | 'ocr'
    | 'agents';
}

export const PROFILE = {
  name: 'Nandani Gayakwad',
  initials: 'NG',
  title: 'AI Automation Developer',
  headline: 'Building Intelligent AI Solutions That Make Work Smarter.',
  subheadline:
    'Generative AI Developer specializing in AI Agents, RAG Pipelines, Voice AI, Meta & WhatsApp Automation, and end-to-end workflow systems.',
  location: 'Indore, Madhya Pradesh, India',
  company: 'VKAPS IT Solution Pvt. Ltd.',
  designation: 'AI Developer',
  experienceLabel: '2+ Years in Generative AI',
  education: 'B.Com, Renaissance College of Commerce & Management, Indore (2022)',
  email: 'nandinigayakwad2002@gmail.com',
  phone: '+918226053534',
  phoneDisplay: '+91 82260 53534',
  github: 'https://github.com/nandinin822',
  linkedin: 'https://www.linkedin.com/in/nandani-gayakwad1215/',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'a-una-milla',
    index: '01',
    title: 'A Una Milla',
    subtitle: 'BookMyFlight · Hackathon Winner',
    category: 'Product & AI',
    accent: '#e98ae0',
    secondaryAccent: '#fb7185',
    badge: '2nd Prize Winner',
    tagline: 'Same trip. Much less money. Travel hacking, made simple for anyone.',
    problem:
      'Most travelers overpay for flights because comparing airline loyalty points, miles transfers, and cash fares across ecosystems is confusing and time-consuming.',
    solution:
      'Built a travel-hacking product concept that compares cash vs. loyalty points booking across Iberia, British Airways, and Qatar Airways ecosystems with smart recommendations (Book Now, Plan Ahead, Flightflix).',
    architecture: [
      'Modern web frontend & planning interface',
      'Loyalty points vs. cash comparison engine',
      'FastAPI backend architecture',
      'Deployed across Vercel & Render workflows',
    ],
    outcome:
      'Secured 2nd Prize and prize money at the Becoming 10X Developers Hackathon organized by VKAPS x SUSTRAIAK Ventures.',
    techStack: ['FastAPI', 'Vercel', 'Render'],
    metrics: [
      { label: 'Award', value: '2nd Prize' },
      { label: 'Ecosystems', value: '3 Airlines' },
      { label: 'Focus', value: 'Product UX' },
    ],
    visualType: 'flight',
  },
  {
    id: 'whatsapp-service-automation',
    index: '02',
    title: 'WhatsApp Service & Booking',
    subtitle: 'AI Customer Service & Appointment Automation',
    category: 'Meta & WhatsApp',
    accent: '#22c55e',
    secondaryAccent: '#34d399',
    tagline:
      'WhatsApp-based AI engagement system with six-service routing, MongoDB history, and automated Calendly scheduling.',
    problem:
      'Businesses lose high-intent customer leads on WhatsApp when inquiries require manual triage, qualification, calendar coordination, and follow-up emails.',
    solution:
      'Developed a WhatsApp AI customer engagement system using Unipile, GPT-4o, RAG, and n8n with a six-service selection flow that routes customers to service-specific AI agents.',
    architecture: [
      'Unipile WhatsApp webhook ingestion & event-driven n8n automation',
      'Six-service selection flow routing to specialized AI agents',
      'MongoDB Atlas (Vector DB) storing customer details & conversation history',
      'Automated qualification, Calendly scheduling & Gmail owner summaries',
    ],
    outcome:
      'Automated end-to-end WhatsApp customer qualification, appointment booking, email notifications, and owner conversation summaries.',
    techStack: [
      'OpenAI GPT-4o',
      'n8n',
      'Unipile',
      'MongoDB Atlas',
      'RAG',
      'WhatsApp',
      'Calendly',
      'Gmail',
    ],
    metrics: [
      { label: 'Routing', value: '6 Services' },
      { label: 'Booking', value: 'Calendly + Gmail' },
      { label: 'Storage', value: 'MongoDB Vector' },
    ],
    visualType: 'whatsapp',
  },
  {
    id: 'property-recommendation-bot',
    index: '03',
    title: 'Property Recommendation Bot',
    subtitle: 'Singapore Real Estate AI · FastAPI & AWS',
    category: 'RAG & Chatbots',
    accent: '#22d3ee',
    secondaryAccent: '#3b82f6',
    tagline:
      'Personalized property recommendation chatbot powered by NLU, RAG, MongoDB Atlas Vector Search, and FastAPI on AWS.',
    problem:
      'Property seekers struggle to filter listings across complex preferences using rigid keyword search filters.',
    solution:
      'Developed an AI chatbot for a Singapore-based property platform integrating natural language understanding with a RAG pipeline and semantic vector search.',
    architecture: [
      'Natural language preference capture & query understanding',
      'Retrieval-Augmented Generation (RAG) for accurate property answers',
      'Scalable Python (FastAPI) backend APIs deployed on AWS',
      'MongoDB & MongoDB Atlas Vector Search for semantic listing retrieval',
    ],
    outcome:
      'Delivered context-aware, personalized property recommendations with secure, scalable AWS cloud hosting.',
    techStack: ['OpenAI LLMs', 'Python', 'FastAPI', 'MongoDB Atlas', 'Vector Search', 'RAG', 'AWS'],
    metrics: [
      { label: 'Region', value: 'Singapore' },
      { label: 'Search', value: 'Vector Search' },
      { label: 'Cloud', value: 'AWS + FastAPI' },
    ],
    visualType: 'rag',
  },
  {
    id: 'electronics-support-bot',
    index: '04',
    title: 'Electronics Support Bot',
    subtitle: '1000+ FAQs · Apple, Samsung, HP, Lenovo & Dell',
    category: 'GenAI & LLMs',
    accent: '#7c5cff',
    secondaryAccent: '#22d3ee',
    tagline:
      'Brand-aware RAG customer support chatbot trained on 1000+ electronics refurbishing FAQs with context-aware follow-ups.',
    problem:
      'Electronics refurbishing support teams handle high volumes of repetitive multi-brand questions across devices, warranties, and diagnostics.',
    solution:
      'Built an AI-driven customer support chatbot trained on 1000+ FAQs covering Apple, Samsung, HP, Lenovo, and Dell using Python (Flask) and RAG.',
    architecture: [
      '1000+ multi-brand FAQ knowledge ingestion & semantic indexing',
      'RAG pipeline for factual, domain-specific support responses',
      'Context-aware follow-up handling for smooth conversational flow',
      'Python (Flask) backend orchestration with MongoDB Vector Search',
    ],
    outcome:
      'Delivered scalable, brand-aware AI customer support reducing manual effort and improving response quality.',
    techStack: ['OpenAI LLMs', 'Python', 'Flask', 'MongoDB Atlas', 'Vector Search', 'RAG'],
    metrics: [
      { label: 'Knowledge', value: '1000+ FAQs' },
      { label: 'Brands', value: '5 Major OEMs' },
      { label: 'Backend', value: 'Flask + RAG' },
    ],
    visualType: 'chatbot',
  },
  {
    id: 'voice-ai-agents',
    index: '05',
    title: 'AI Voice Agents',
    subtitle: 'STT/TTS · Vapi, Retell, Deepgram & ElevenLabs',
    category: 'Voice AI',
    accent: '#10b981',
    secondaryAccent: '#22d3ee',
    tagline: 'Natural-sounding AI phone agents that listen, reason, and act in real time.',
    problem:
      'Missed inbound calls and manual booking confirmations cost small businesses high-intent leads every single day.',
    solution:
      'Built conversational voice AI solutions combining low-latency STT/TTS pipelines with LLM-driven voice agents and telephony integration.',
    architecture: [
      'Real-time STT/TTS via Deepgram, Whisper & ElevenLabs',
      'Call orchestration with Vapi, Retell AI & Twilio',
      'Dynamic prompt routing & conversational turn-taking',
      'Post-call webhook logging into automation workflows',
    ],
    outcome:
      'Enables automated inbound and outbound voice handling for bookings, FAQs, and follow-up reminders.',
    techStack: ['Vapi', 'Retell AI', 'Deepgram', 'Whisper', 'ElevenLabs', 'Twilio'],
    metrics: [
      { label: 'Platforms', value: 'Vapi / Retell' },
      { label: 'Speech', value: 'Deepgram + 11Labs' },
      { label: 'Telephony', value: 'Twilio' },
    ],
    visualType: 'voice',
  },
  {
    id: 'workflow-automation',
    index: '06',
    title: 'Workflow & Browser Auto',
    subtitle: 'n8n · Make.com · Zapier · Playwright & Apify',
    category: 'Automation',
    accent: '#fb923c',
    secondaryAccent: '#f43f5e',
    tagline: 'Connecting apps, APIs, and browser workflows to eliminate repetitive manual work.',
    problem:
      'Small businesses waste hours copying data across forms, CRMs, spreadsheets, web portals, and reporting tools.',
    solution:
      'Built end-to-end automated workflows across n8n, Make.com, Zapier, Playwright browser automation, and Apify scraping.',
    architecture: [
      'Event-driven triggers via webhooks & REST API integrations',
      'Multi-step orchestration in n8n, Make.com, Zapier & GoHighLevel',
      'Browser automation & web scraping using Playwright & Apify',
      'Automated notifications, summaries & business reports',
    ],
    outcome:
      'Transforms fragile manual operations into reliable, self-running business pipelines.',
    techStack: ['n8n', 'Make.com', 'Zapier', 'Playwright', 'Apify', 'Python'],
    metrics: [
      { label: 'Platforms', value: 'n8n · Make' },
      { label: 'Browser', value: 'Playwright' },
      { label: 'Integration', value: 'REST + Webhooks' },
    ],
    visualType: 'automation',
  },
  {
    id: 'document-ocr',
    index: '07',
    title: 'AI Doc & OCR',
    subtitle: 'Intelligent PDF Extraction',
    category: 'Document AI',
    accent: '#a78bfa',
    secondaryAccent: '#ec4899',
    tagline: 'From messy PDFs and scans to clean, structured business data.',
    problem:
      'Manual data entry from invoices, forms, and scanned PDFs is slow, repetitive, and error-prone.',
    solution:
      'Built AI document processing workflows that combine OCR text extraction with LLM-driven field parsing, validation, and structured JSON output.',
    architecture: [
      'PDF ingestion & OCR text extraction pipeline',
      'LLM schema extraction with Pydantic validation',
      'Automated routing to databases or spreadsheets',
      'Confidence checks & exception review paths',
    ],
    outcome:
      'Automates document triage and turns unstructured files into immediately usable records.',
    techStack: ['OCR', 'PDF Processing', 'OpenAI', 'Gemini', 'Python', 'Pydantic'],
    metrics: [
      { label: 'Input', value: 'PDF / Scans' },
      { label: 'Output', value: 'Clean JSON' },
      { label: 'Validation', value: 'Pydantic' },
    ],
    visualType: 'ocr',
  },
  {
    id: 'ai-ml-agents',
    index: '08',
    title: 'AI Agents & Media Gen',
    subtitle: 'LangGraph, CrewAI, AutoGen & HeyGen',
    category: 'AI / ML',
    accent: '#38bdf8',
    secondaryAccent: '#7c5cff',
    tagline: 'Multi-agent orchestration and AI image/video generation workflows.',
    problem:
      'Complex business processes require multi-step agent reasoning, tool execution, and automated media generation.',
    solution:
      'Designed multi-agent systems with LangGraph, AutoGen, and CrewAI alongside AI image/video avatar workflows using HeyGen, ComfyUI, and FLUX.',
    architecture: [
      'Agentic orchestration via LangGraph, AutoGen & CrewAI',
      'Multi-LLM routing across GPT, Claude, Gemini, Llama, DeepSeek & Groq',
      'AI video & avatar generation with HeyGen, ComfyUI & FLUX',
      'Containerized deployment across GCP, AWS, Azure & Docker',
    ],
    outcome:
      'Bridges multi-agent AI reasoning with scalable cloud deployment and generative media.',
    techStack: ['LangGraph', 'CrewAI', 'AutoGen', 'HeyGen', 'ComfyUI', 'GCP / AWS'],
    metrics: [
      { label: 'Agents', value: 'LangGraph · CrewAI' },
      { label: 'Media', value: 'HeyGen · FLUX' },
      { label: 'Cloud', value: 'GCP · AWS · Azure' },
    ],
    visualType: 'agents',
  },
  {
    id: 'whatsapp-watch-autogen',
    index: '09',
    title: 'Watch Buy & Sell Bot',
    subtitle: 'WhatsApp AutoGen Multi-Agent · Branded Watches',
    category: 'Meta & WhatsApp',
    accent: '#f59e0b',
    secondaryAccent: '#22c55e',
    tagline:
      'WhatsApp AutoGen multi-agent assistant for buying and selling branded watches with image support, DB-driven qualification, and budget matching.',
    problem:
      'Luxury and branded watch buyers and sellers on WhatsApp need tailored guidance, evaluating watch photos, condition, brand preferences, and budget before matching inventory.',
    solution:
      'Built an AutoGen multi-agent WhatsApp bot that first identifies whether the user wants to buy or sell a branded watch, accepts watch images, and triggers specialized agents that ask predefined database-backed questions to match the best options by need and budget.',
    architecture: [
      'Initial intent routing on WhatsApp: Buy Watch vs. Sell Watch flow',
      'Image upload handling for branded watch identification and seller listings',
      'AutoGen multi-agent orchestration triggered by user intent',
      'Database-stored predefined qualification questions & budget/need matching',
    ],
    outcome:
      'Automated end-to-end buyer discovery and seller intake on WhatsApp, delivering relevant watch recommendations tailored to user needs and budget.',
    techStack: ['AutoGen', 'WhatsApp API', 'Python', 'OpenAI LLMs', 'Database', 'AI Agents'],
    metrics: [
      { label: 'Framework', value: 'AutoGen Agents' },
      { label: 'Input', value: 'Text + Watch Images' },
      { label: 'Matching', value: 'Need & Budget' },
    ],
    visualType: 'whatsapp',
  },
];

export const EXPERIENCE = [
  {
    role: 'Jr. Software Engineer – AI/Automation',
    company: 'VKAPS IT Solutions Pvt. Ltd.',
    period: '5 Nov 2024 – 29 Jan 2027',
    location: 'Indore, India',
    current: true,
    description:
      'Designing and developing AI-powered applications, AI agents, RAG pipelines, voice bots, Meta/WhatsApp integrations, and end-to-end automation workflows.',
    highlights: ['Generative AI', 'AI Automation', 'RAG & Chatbots', 'AI Agents'],
  },
  {
    role: 'AI Training (3 Months)',
    company: 'VKAPS IT Solutions Pvt. Ltd.',
    period: '1 Aug 2024 – Oct 2024',
    location: 'Indore, India',
    current: false,
    description:
      'Intensive practical training in LLM frameworks, prompt engineering, APIs, vector databases, and workflow automation systems.',
    highlights: ['LangChain', 'Prompt Engineering', 'FastAPI', 'Vector DBs'],
  },
  {
    role: 'Python + AI Internship',
    company: 'VKAPS IT Solutions Pvt. Ltd.',
    period: '20 Feb 2024 – 24 Jul 2024',
    location: 'Indore, India',
    current: false,
    description:
      'Hands-on internship focused on Python and foundational AI development while transitioning into Generative AI engineering.',
    highlights: ['Python', 'AI Foundations', 'Automation Basics', 'Self-Learning'],
  },
  {
    role: 'WordPress Developer',
    company: 'Heylex Media Pvt. Ltd.',
    period: '1 Jul 2023 – 20 Jul 2024',
    location: 'Bengaluru, India',
    current: false,
    description:
      'Built, customized, and maintained responsive WordPress websites and client digital experiences while simultaneously upskilling in Python & AI.',
    highlights: ['WordPress', 'Custom Themes', 'Web Delivery', 'Client Sites'],
  },
  {
    role: 'Frontend & WordPress Developer',
    company: 'Atzean Technologies LLP',
    period: '1 Oct 2022 – 2 Jun 2023',
    location: 'Indore, India',
    current: false,
    description:
      'Started professional tech career developing responsive frontend interfaces and WordPress websites after transitioning from a B.Com background.',
    highlights: ['Frontend', 'HTML / CSS', 'WordPress'],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'AI Technologies & Agents',
    color: '#7c5cff',
    items: [
      'Generative AI',
      'LLMs & RAG',
      'LangGraph',
      'AutoGen',
      'CrewAI',
      'LangChain',
      'Prompt Engineering',
      'NLP',
      'AI Agents',
    ],
  },
  {
    title: 'LLMs & Media Generation',
    color: '#22d3ee',
    items: [
      'OpenAI GPT',
      'Claude',
      'Google Gemini',
      'Meta Llama',
      'DeepSeek',
      'Mistral',
      'Groq',
      'HeyGen',
      'DALL·E & FLUX',
      'ComfyUI & Stable Diffusion',
    ],
  },
  {
    title: 'Backend, Vector DBs & Cloud',
    color: '#10b981',
    items: [
      'Python',
      'FastAPI & Flask',
      'MongoDB Atlas & SQL (Basic)',
      'CockroachDB',
      'Pinecone & Qdrant',
      'FAISS & ChromaDB',
      'GCP, AWS (Basic) & Azure (Basic)',
      'Docker',
    ],
  },
  {
    title: 'Automation, Meta & Voice AI',
    color: '#e98ae0',
    items: [
      'n8n',
      'Make.com',
      'Zapier',
      'Meta WhatsApp API',
      'Unipile & AiSensy',
      'Vapi & Retell AI',
      'Deepgram & Whisper',
      'ElevenLabs & Twilio',
    ],
  },
  {
    title: 'Browser, API & Testing',
    color: '#fb7185',
    items: [
      'Playwright',
      'Apify & Web Scraping',
      'REST APIs & Webhooks',
      'Botpress & GoHighLevel',
      'Streamlit',
      'Postman & Requestly',
      'Vercel & Render',
      'GitHub Actions',
    ],
  },
];

export const JOURNEY_STEPS = [
  {
    year: 'B.Com 2022',
    title: 'Renaissance College, Indore',
    desc: 'Completed B.Com from Renaissance College of Commerce & Management, Indore, building strong business fundamentals.',
  },
  {
    year: 'Oct 2022',
    title: 'Atzean Technologies LLP',
    desc: 'Launched tech career as a Frontend & WordPress Developer (Oct 2022 – Jun 2023).',
  },
  {
    year: 'Jul 2023',
    title: 'Heylex Media Pvt. Ltd.',
    desc: 'WordPress Developer (Jul 2023 – Jul 2024) while transitioning into Python & AI.',
  },
  {
    year: 'Feb 2024',
    title: 'Python + AI Intern · VKAPS',
    desc: 'Completed unpaid Python + AI internship (Feb – Jul 2024) & 2-month AI training (Aug – Oct 2024).',
  },
  {
    year: 'Nov 2024',
    title: 'Jr. Software Engineer – AI/Automation',
    desc: 'Building AI agents, RAG pipelines, voice AI, and Meta/WhatsApp automations at VKAPS.',
  },
];

export const BUSINESS_SERVICES = [
  'Lead management automation',
  'Automated customer support',
  'AI-powered chatbots',
  'AI voice agents',
  'Automated follow-ups',
  'Data entry & OCR automation',
  'Business reporting pipelines',
  'Meta & WhatsApp workflows',
];

export interface HackathonWin {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  organizer: string;
  summary: string;
  highlights: string[];
  tech: string[];
  accent: string;
  projectId?: string;
}

export const HACKATHON_WINS: HackathonWin[] = [
  {
    id: 'a-una-milla',
    tabLabel: '01 · A Una Milla',
    badge: '2nd Prize Winner',
    title: 'A Una Milla (BookMyFlight)',
    subtitle: 'Becoming 10X Developers Hackathon',
    organizer: 'Organized by VKAPS in association with SUSTRAIAK Ventures',
    summary:
      '"Same trip. Much less money. Travel hacking, made simple for anyone." A smart flight and travel-hacking platform comparing cash vs. loyalty points across Iberia, British Airways, and Qatar Airways ecosystems.',
    highlights: [
      'Cash vs. loyalty points & miles booking comparison',
      'Book Now, Plan Ahead & Flightflix planning modes',
      'Secured 2nd Prize and cash award',
    ],
    tech: ['FastAPI', 'Vercel', 'Render'],
    accent: '#e98ae0',
    projectId: 'a-una-milla',
  },
  {
    id: 'aegis-care',
    tabLabel: '02 · Aegis Care',
    badge: 'Prize Winner · Own Idea',
    title: 'Aegis Care',
    subtitle: 'Real-Life User Problem-Solving Solution',
    organizer: 'Hackathon Award-Winning Concept',
    summary:
      'My own original real-life problem-solving concept built to address practical user care and support challenges, pitched and recognized with a hackathon prize.',
    highlights: [
      'Original real-life user problem-solving idea',
      'Designed around practical, human-centered usability',
      'Award-winning hackathon pitch & execution',
    ],
    tech: ['AI / Automation', 'User-Centric Design', 'Problem Solving'],
    accent: '#a78bfa',
  },
];
