/* =========================================================
   Edit your content here. index.html renders it automatically.
   filters: ai | fullstack | infra | data
   ========================================================= */

const SKILLS = [
  { group: 'Languages', items: [
    ['Python', 'devicon-python-plain'], ['JavaScript', 'devicon-javascript-plain'],
    ['TypeScript', 'devicon-typescript-plain'], ['Java', 'devicon-java-plain'], ['SQL', 'devicon-azuresqldatabase-plain'] ] },
  { group: 'Frontend', items: [
    ['React', 'devicon-react-original'], ['Next.js', 'devicon-nextjs-plain'],
    ['Tailwind CSS', 'devicon-tailwindcss-original'], ['shadcn/ui', ''] ] },
  { group: 'Backend', items: [
    ['FastAPI', 'devicon-fastapi-plain'], ['Node.js', 'devicon-nodejs-plain'],
    ['Spring Boot', 'devicon-spring-original'], ['REST APIs', ''], ['WebSockets', 'devicon-socketio-original'] ] },
  { group: 'Database', items: [
    ['PostgreSQL', 'devicon-postgresql-plain'], ['pgvector', ''], ['MySQL', 'devicon-mysql-original'],
    ['Supabase', 'devicon-supabase-plain'], ['Redis', 'devicon-redis-plain'] ] },
  { group: 'AI / ML', items: [
    ['RAG', ''], ['Embeddings', ''], ['Claude API', ''], ['Gemini', ''], ['Ollama', ''],
    ['LangGraph', ''], ['LangChain', ''], ['scikit-learn', 'devicon-scikitlearn-plain'] ] },
  { group: 'DevOps & Cloud', items: [
    ['Linux', 'devicon-linux-plain'], ['nginx', 'devicon-nginx-original'], ['systemd', ''],
    ['Docker Compose', 'devicon-docker-plain'], ['Azure', 'devicon-azure-plain'], ["Let's Encrypt", ''] ] },
  { group: 'Tools', items: [
    ['Git', 'devicon-git-plain'], ['GitHub', 'devicon-github-original'], ['VS Code', 'devicon-vscode-plain'],
    ['pytest', 'devicon-pytest-plain'], ['Playwright', 'devicon-playwright-plain'], ['Tableau', ''], ['Claude Code', ''] ] },
  { group: 'Soft skills', items: [
    ['Client communication', ''], ['Cross-team coordination', ''], ['Root-cause analysis', ''], ['Technical writing', ''] ] },
];

const PROJECTS = [
  {
    id: 'lenny',
    featured: true,
    title: 'Lenny Growth Assistant',
    filters: ['ai', 'fullstack'],
    role: 'Solo',
    image: '', // e.g. 'assets/projects/lenny.png'
    summary: 'A RAG assistant that answers product-strategy questions with timestamp-linked YouTube citations from 53 podcast episodes, and refuses to guess.',
    stack: ['Python', 'FastAPI', 'React/Vite', 'PostgreSQL + pgvector', 'Docker Compose', 'Claude', 'Ollama', 'pytest'],
    metrics: [['1,570', 'searchable chunks'], ['33→100%', 'retrieval success'], ['39', 'tests']],
    problem: 'Great product advice is buried in hours of podcast audio, and plain LLMs make up quotes.',
    solution: 'Ingest the transcripts, split them into speaker-turn chunks, embed the chunks, and answer only from retrieved evidence, linking each claim to the exact timestamp.',
    result: '1,570 searchable chunks; retrieval success raised from ~33% to 100% in trials; a 39-test suite.',
    features: [
      'Cited answers with clickable timestamp links',
      'A "not covered" reply when the evidence is too weak, instead of a hallucinated answer',
      'Long-form essays drawn from several episodes',
      'Swap between Claude and a local Ollama model with one environment variable',
      'Runs as one Docker Compose stack (API, frontend, database)',
    ],
    challenges: [
      ['Silent data loss', 'A regex (\\s+) matched across newlines and dropped 22% of conversation turns across 74% of the corpus. A unit test caught it, not manual checking. Lesson: test the data pipeline, not only the API.'],
      ['Unreliable LLM queries', 'Letting the model write search queries failed often. Building queries deterministically took success from ~33% to 100%. Lesson: don\'t hand the LLM what plain code can do.'],
      ['Quote misattribution', 'Multi-episode essays mixed up who said what. Fixed by capping episodes per essay and restructuring the prompt, checked with before/after trials.'],
    ],
    links: [['Demo video', 'https://youtu.be/xEUvi81DIfg'], ['GitHub', 'https://github.com/beutkarshh/The-Lenny-Growth-Assistant']],
  },
  {
    id: 'elevra',
    featured: true,
    title: 'Elevra.ai: Campus Analytics Platform',
    filters: ['fullstack', 'ai', 'infra'],
    role: 'Team of 3. I built the student workspace, voice mock interviewer, AI assistants and practice API, and owned the production deployment.',
    image: '',
    summary: 'Helps colleges spot at-risk students early by merging scattered data into one explainable 0–100 readiness score, with dashboards for students, mentors and admins.',
    stack: ['Next.js 14', 'TypeScript', 'FastAPI', 'Supabase', 'Gemini', 'ElevenLabs', 'Linux', 'nginx', 'systemd'],
    metrics: [['1,500', 'students scored'], ['27', 'tables under RLS'], ['230+', 'tests passing']],
    problem: 'Student data sits in 7 separate sources, so mentors find out who\'s struggling too late.',
    solution: 'One merged record per student, a weighted success score with risk flags, and role-based dashboards, plus an AI mock interviewer for practice.',
    result: '1,500 students scored; 27 tables under row-level security; 230+ tests passing; live in production.',
    features: [
      'Voice mock interviewer: resume-aware questions across 5 interview stages',
      '3-tier LLM fallback (Flash-Lite → 2.5 Flash → question bank) so an interview turn never stalls',
      'AI assistants that answer only from the data the caller is allowed to see',
      'Coaching memory that re-tests the student\'s weak topics',
      'Role-scoped API: mentors see only their own mentees (21 unit tests, including the 403 case)',
      'What-if simulator and improvement plan in the student workspace',
    ],
    challenges: [
      ['Deploying onto a shared server with 21 apps running', 'Audited ports and services first, then used a dedicated user, my own ports, systemd units and my own nginx server block. All 21 apps stayed up.'],
      ['Intermittent 502s', 'The nginx log showed "upstream sent too big header" (large auth cookies). Raised the proxy buffers in our site config only, after a backup and nginx -t. About 25 errors before the fix, none after.'],
      ['Login redirected to localhost', 'Behind the proxy, the Next.js middleware built redirects from the internal host. Fixed with proxy_redirect. Lesson: read the logs before guessing, and change only what you own.'],
    ],
    links: [['Live site', 'https://elevra.engimind.cloud'], ['GitHub', 'https://github.com/Beast123-cmd/Elevra.ai']],
  },
  {
    id: 'sql',
    featured: true,
    title: 'AI-Powered SQL Query Generator',
    filters: ['ai', 'data', 'fullstack'],
    role: '',
    image: '',
    summary: 'Ask a business question in plain English and get optimized SQL back, for MySQL, Trino or Spark SQL.',
    stack: ['Python', 'FastAPI', 'React', 'Node.js', 'SQL', 'Microsoft Azure'],
    metrics: [['85%', 'accuracy gain from schema-awareness'], ['12.8s', 'query generation'], ['3', 'SQL dialects']],
    problem: 'Non-technical people wait on engineers for every report.',
    solution: 'Read the live database schema, then generate SQL in the correct dialect.',
    result: '85% accuracy improvement from schema-awareness; 12.8s query generation; deployed on Azure.',
    features: ['Schema-aware generation', '3 SQL dialects: MySQL, Trino, Spark SQL', 'React UI', 'Azure-hosted database'],
    challenges: [
      ['Dialect differences', 'The same question needs different syntax and functions across transactional databases (MySQL) and big-data engines (Trino, Spark SQL).'],
    ],
    links: [['GitHub', 'https://github.com/beutkarshh/AI-Powered-SQL-Query-Generator']],
  },
  {
    id: 'voice',
    title: 'AI Voice Agent: CRM Calling Platform',
    filters: ['ai', 'infra'],
    role: '',
    image: '',
    summary: 'A real-time voice agent that makes outbound sales calls and handles support calls. Callers can interrupt it mid-sentence.',
    stack: ['Node.js', 'Gemini', 'ElevenLabs', 'Exotel / Twilio', 'Event queues'],
    metrics: [],
    problem: 'Manual calling doesn\'t scale.',
    solution: 'An autonomous agent running voice activity detection → speech-to-text → LLM → streaming text-to-speech.',
    result: 'One multi-tenant pipeline serving many business clients, each with its own prompts and knowledge base.',
    features: ['Barge-in (interrupt) handling', 'Multi-tenant configuration', 'Telephony behind an event queue'],
    challenges: [['Latency under load', 'Keeping latency low while handling several concurrent audio streams.']],
    links: [],
  },
  {
    id: 'webnav',
    title: 'Web Navigator AI',
    award: '🏆 1st Runner-Up · HackXLerate 2025',
    filters: ['ai'],
    role: '',
    image: '',
    summary: 'A multi-agent system that browses e-commerce sites on its own and extracts structured product data.',
    stack: ['Python', 'Playwright', 'Ollama', 'FastAPI'],
    metrics: [],
    features: ['Intent parsing → site selection → query optimization', 'Local LLMs chosen for cost and privacy', 'Browser automation with Playwright'],
    challenges: [],
    links: [],
  },
  {
    id: 'meds',
    title: 'Meds-AI',
    award: '🏆 2nd Runner-Up · Global Digital Health Summit 2025',
    filters: ['ai'],
    role: 'Team member (co-built)',
    image: '',
    summary: 'Five AI agents work through a diagnosis: symptoms, literature search, case matching, treatment suggestions and a summary.',
    stack: ['Python', 'LangGraph', 'LangChain', 'REST APIs'],
    metrics: [],
    features: ['LangGraph orchestration of 5 agents', 'Live data from PubMed, EuropePMC, IndMed and CDSCO'],
    challenges: [],
    links: [['GitHub (team repo)', 'https://github.com/pratik3847/GDHS_dev_dynamos']],
  },
];
