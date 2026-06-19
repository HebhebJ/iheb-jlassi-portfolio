export interface Project {
  slug: string;
  title: string;
  shortDes: string;
  category: string;
  tags: string[];
  repo: string;
  link: string;
  showSource?: boolean;
  gradient: string;
  accent: string;
  fullDescription: string;
  summaryPoints?: string[];
  highlights: string[];
  stack: { area: string; techs: string }[];
  results: string[];
  screenshots: string[];
  resources?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    slug: 'medi-atlas',
    title: 'Medi Atlas',
    shortDes: 'Bilingual export website for a Tunisian Deglet Ennour dates brand, with product lines, RTL Arabic support, and quote-focused navigation.',
    category: 'Web',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    repo: 'https://github.com/HebhebJ/MAGIC_Website',
    link: 'https://www.medi-atlas.net/',
    showSource: false,
    gradient: 'from-orange-400/20 via-emerald-400/10 to-transparent',
    accent: 'orange-400',
    fullDescription:
      'A polished commercial website for Medi Atlas Global Interchange (MAGIC), presenting Tunisian Deglet Ennour dates for international markets through a responsive, bilingual English/Arabic experience with premium product storytelling and clear quote/contact paths.',
    summaryPoints: [
      'Live B2B export website.',
      'English / Arabic with RTL support.',
      'Product, packaging, and quote flow.',
    ],
    highlights: [
      'Built a responsive Vite + React website with route-based pages for home, about, products/sectors, and contact.',
      'Implemented bilingual English/Arabic content with RTL layout switching for Arabic navigation and product presentation.',
      'Designed product and packaging sections for Deglet Ennour date lines, including export-ready formats, packaging cards, and spec sheet links.',
      'Added immersive brand visuals with hero imagery, product photography, video sections, animated packaging stacks, and responsive mobile layouts.',
      'Structured calls to action around product discovery and quote requests to support an export-focused B2B workflow.',
    ],
    stack: [
      { area: 'Frontend', techs: 'React 18, TypeScript, Vite' },
      { area: 'Styling', techs: 'Tailwind CSS, shadcn/ui, Radix UI primitives' },
      { area: 'Routing', techs: 'React Router DOM' },
      { area: 'State / UX', techs: 'React Context for language switching, TanStack Query, Lucide icons' },
      { area: 'Content', techs: 'Bilingual EN/AR copy, RTL support, product media, packaging spec sheets' },
    ],
    results: [
      'Live production site deployed on the custom domain medi-atlas.net.',
      'Professional bilingual presentation for Tunisian date exports, covering brand story, product lines, packaging, and contact flow.',
      'Mobile-ready layout with dedicated responsive hero imagery and product sections.',
    ],
    screenshots: [
      '/captures/medi-atlas/1.png',
      '/captures/medi-atlas/2.png',
      '/captures/medi-atlas/3.png',
    ],
  },
  {
    slug: 'arabesque-assila',
    title: 'Arabesque Assila',
    shortDes: 'Full-stack e-commerce storefront for artisanal Tunisian pastries, with product catalog, cart, order tracking, and admin dashboard.',
    category: 'Web',
    tags: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'Prisma'],
    repo: 'https://github.com/HebhebJ/arabesqueassila_frontend',
    link: 'https://arabesqueassila-frontend.vercel.app/',
    showSource: false,
    gradient: 'from-amber-400/20 via-yellow-400/10 to-transparent',
    accent: 'amber-400',
    fullDescription:
      'A full-stack e-commerce platform for Arabesque Assila, an artisanal Tunisian pastry brand. The React storefront showcases products by category, handles cart and checkout flows, lets customers track orders, and is backed by a secure Express API with Prisma-managed persistence and Cloudinary media handling.',
    summaryPoints: [
      'Live pastry storefront.',
      'Catalog, cart, and order tracking.',
      'Admin-backed product management.',
    ],
    highlights: [
      'Built a responsive Vite + React + TypeScript storefront with a warm, brand-aligned UI, product category filters, and mobile-first navigation.',
      'Implemented full shopping flow: product grid, add-to-cart, order creation, and customer order status tracking ("Suivi Commande").',
      'Developed an admin dashboard v1.1 for category management, featured products, automatic slug generation, and caching optimizations.',
      'Built the backend with Node.js, Express, TypeScript, and Prisma, using JWT authentication, bcrypt password hashing, and role-based access.',
      'Integrated Cloudinary for product image uploads and Multer for multipart handling, with rate limiting and Helmet for API hardening.',
    ],
    stack: [
      { area: 'Frontend', techs: 'React 18, TypeScript, Vite' },
      { area: 'Styling', techs: 'Tailwind CSS, shadcn/ui, CSS animations' },
      { area: 'Backend', techs: 'Node.js, Express, TypeScript, tsx' },
      { area: 'Database', techs: 'Prisma ORM' },
      { area: 'Auth & Security', techs: 'JWT, bcrypt, cookie-parser, helmet, express-rate-limit' },
      { area: 'Media', techs: 'Cloudinary, Multer' },
    ],
    results: [
      'Live storefront deployed on Vercel with a custom branded experience for Tunisian pastries.',
      'End-to-end product-to-order flow with admin controls for catalog and featured items.',
      'Secure API with authentication, rate limiting, and structured media upload pipeline.',
    ],
    screenshots: [
      '/captures/arabesqueassila/1.png',
      '/captures/arabesqueassila/2.png',
      '/captures/arabesqueassila/3.png',
    ],
  },
  {
    slug: 'dessa-tn',
    title: 'DESSA.tn',
    shortDes: 'Real-estate marketplace for Tunisia with public listings, user dashboards, subscriptions, boosted ads, payments, and admin operations.',
    category: 'Web',
    tags: ['Next.js', 'NestJS', 'MongoDB', 'NextAuth', 'AWS S3'],
    repo: 'https://github.com/NidhalChelhi/dessa-front-ts',
    link: 'https://www.dessa.tn/',
    showSource: false,
    gradient: 'from-cyan-400/20 via-blue-400/10 to-transparent',
    accent: 'cyan-400',
    fullDescription:
      'A production real-estate platform for buying, selling, and renting properties in Tunisia. The system combines a public Next.js marketplace, a NestJS API, and a separate admin dashboard for listing moderation, monetization, and operational management.',
    summaryPoints: [
      'Live Tunisian real-estate marketplace.',
      'User dashboard, listings, favorites, and invoices.',
      'ClickToPay plans, boosts, ads, and admin tooling.',
    ],
    highlights: [
      'Delivered the project during a 45-day internship at Omri Tech Solutions, turning DESSA into a production online real-estate platform for agencies and individual users.',
      'Migrated the frontend from React/JavaScript to Next.js/TypeScript for stronger maintainability, routing, scalability, and production performance.',
      'Built advanced search and filtering for location, price, transaction type, and property type across apartments, villas, land, offices, and rental listings.',
      'Implemented a user dashboard for publishing properties, managing listings, tracking favorites, viewing invoices, buying boosts, and reserving advertising spaces.',
      'Reworked authentication around NestJS access/refresh tokens managed through NextAuth, improving security and logged-in user experience.',
      'Integrated ClickToPay for online payments covering subscriptions, boosted listings, and ad banners, with success/failure callbacks and invoice emails.',
      'Added AWS S3 image storage and OpenStreetMap location pinning so agencies can publish rich, map-ready property listings at scale.',
    ],
    stack: [
      { area: 'Frontend', techs: 'Next.js 14, React 18, TypeScript, Bootstrap, Sass, NextAuth' },
      { area: 'Backend', techs: 'NestJS 10, MongoDB, Mongoose, Passport JWT, class-validator' },
      { area: 'Media / Maps', techs: 'AWS S3 presigned uploads, Leaflet, React Leaflet, OpenStreetMap' },
      { area: 'Business Flows', techs: 'Subscriptions, boosts, ad banners, ClickToPay, invoices, Nodemailer' },
      { area: 'Admin', techs: 'Next.js admin dashboard, Tailwind CSS, ApexCharts, React Table' },
    ],
    results: [
      'Production marketplace flow from property discovery to authenticated publishing and profile/dashboard management.',
      'Monetized platform features covering plans, promoted listings, advertising spaces, payment states, and invoice emails.',
      'Separate public frontend, backend API, and admin dashboard for real operational use.',
    ],
    screenshots: [
      '/captures/dessa-tn/4.jpeg',
      '/captures/dessa-tn/1.jpeg',
      '/captures/dessa-tn/2.jpeg',
      '/captures/dessa-tn/3.jpeg',
    ],
    resources: [
      { label: 'Internship Poster', href: '/docs/dessa-internship-poster.pdf' },
    ],
  },
  {
    slug: 'quiz-game',
    title: 'Quiz Game',
    shortDes: 'Real-time multiplayer quiz platform with solo/1v1/private rooms, economic system, and AI-generated avatars.',
    category: 'Real-time',
    tags: ['Next.js', 'TypeScript', 'Socket.IO', 'MongoDB', 'Qwen'],
    repo: 'https://github.com/HebhebJ/quiz-backend',
    link: 'https://quiz-master-tn.vercel.app/',
    gradient: 'from-emerald-400/20 via-teal-400/10 to-transparent',
    accent: 'emerald-400',
    fullDescription:
      'A competitive quiz game accessible in solo and multiplayer real-time modes (1v1, private rooms), with a complete economic system (user accounts, wallet, cosmetics shop) and AI-assisted content generation.',
    highlights: [
      'Built a real-time server with Express + Socket.IO managing private rooms via alphanumeric codes, synchronized questions, shared timers, screen locking at end of round, and rematch logic with host transfer.',
      'Implemented secure authentication (Argon2 hash, JWT access/refresh), user profiles with personal stats, global leaderboard, and match history.',
      'Built a /shop catalog with cosmetics (skins, badges), multi-criteria filters and sorting, wallet management, and internal transactions.',
      'Created an AI generative avatar system using local models (Qwen/Ollama) with Cloudinary + Sharp for image storage and optimization.',
      'Developed the AI Question Factory module for automatic quiz question generation (duplicate prevention via slugify + Zod validation), database seeding, and continuous catalog enrichment.',
    ],
    stack: [
      { area: 'Frontend', techs: 'Next.js 15, React 19, TypeScript, Tailwind CSS v4, Socket.IO-client' },
      { area: 'Backend', techs: 'Node.js, Express, Socket.IO' },
      { area: 'Database', techs: 'MongoDB (Mongoose ODM)' },
      { area: 'AI / Media', techs: 'Qwen/Ollama (avatar generation), Cloudinary, Sharp' },
      { area: 'Auth & Utils', techs: 'JWT, Argon2, UUID/NanoID, Zod' },
    ],
    results: [
      'Playable platform in solo and multiplayer with < 100 ms latency on LAN.',
      'Complete economic system (wallet + shop) integrated into user profiles.',
      'Hundreds of questions auto-generated via the AI module, reducing manual content creation time.',
    ],
    screenshots: [
      '/captures/quiz-game/1.png',
      '/captures/quiz-game/2.png',
      '/captures/quiz-game/3.png',
      '/captures/quiz-game/4.png',
      '/captures/quiz-game/5.png',
      '/captures/quiz-game/6.png',
      '/captures/quiz-game/7.png',
      '/captures/quiz-game/8.png',
      '/captures/quiz-game/9.png',
      '/captures/quiz-game/10.png',
    ],
  },
  {
    slug: 'a-team',
    title: 'A-TEAM',
    shortDes: 'Agentic dev system that generates complete projects from a sentence. Multi-agent pipeline with resumable state and web dashboard.',
    category: 'AI & Agents',
    tags: ['Python', 'FastAPI', 'OpenRouter', 'LLMs'],
    repo: 'https://github.com/HebhebJ/A-TEAM',
    link: 'https://github.com/HebhebJ/A-TEAM',
    gradient: 'from-violet-400/20 via-purple-400/10 to-transparent',
    accent: 'violet-400',
    fullDescription:
      'An agentic development system that generates complete software projects from a single sentence. A deterministic Python state machine (no LLM for orchestration) pilots a multi-agent pipeline of specialized agents: Architect, Planner, Workers, and Reviewer.',
    highlights: [
      'Multi-agent pipeline: the Architect chooses the stack and writes architecture documents; the Planner breaks work into phases and tasks; Workers implement each task; the Reviewer validates or rejects with feedback (up to 3 retries).',
      '5 operating modes (standard, auto, light, turbo, yolo) controlling human checkpoints and review frequency. Standard mode has editable intermediate checkpoints at every step.',
      'Fault recovery: state saved after each step (state.json), allowing resumption of interrupted runs at any time via CLI or dashboard.',
      'Web dashboard: real-time interface for launching projects, visualizing agent activity, approving checkpoints, managing runs, and performing manual interventions.',
      'Advanced configuration: LLM models configurable per agent via config.toml, supporting any OpenAI/OpenRouter-compatible endpoint.',
    ],
    stack: [
      { area: 'Orchestration', techs: 'Python 3.11+, deterministic state machine' },
      { area: 'Dashboard', techs: 'FastAPI (backend), integrated web frontend' },
      { area: 'LLM', techs: 'OpenRouter (Claude, GPT-4, etc.), configurable per agent' },
      { area: 'Config', techs: 'TOML, environment variables' },
    ],
    results: [
      'End-to-end generation of applications (frontend + backend + DB + Docker) from a natural language prompt.',
      'Resilient architecture with state recovery, automatic review, and correction loops.',
    ],
    screenshots: [
      '/captures/a-team/1.png',
      '/captures/a-team/2.png',
    ],
  },
  {
    slug: 'langpal',
    title: 'LangPal',
    shortDes: 'Voice-first AI English tutor with WebSocket streaming, speech recognition/synthesis, and local conversation history.',
    category: 'AI & Agents',
    tags: ['Next.js', 'FastAPI', 'WebSocket', 'Web Speech API'],
    repo: 'https://github.com/HebhebJ/langpal',
    link: 'https://github.com/HebhebJ/langpal',
    gradient: 'from-sky-400/20 via-blue-400/10 to-transparent',
    accent: 'sky-400',
    fullDescription:
      'A voice-first AI tutor for practicing English conversation in real time. A voice-first application where the user speaks to an AI tutor, receives streamed responses with browser text-to-speech, and keeps conversation history locally.',
    highlights: [
      'Real-time conversation: native WebSocket transport between Next.js frontend and FastAPI backend, responses streamed chunk by chunk for a fluid experience.',
      'Voice I/O: Web Speech API for speech recognition (speech-to-text) and synthesis (text-to-speech), with a Skip button to interrupt playback.',
      'Local persistence: conversation history stored in localStorage (10 session limit), with resume, rename, and delete.',
      'Token tracking: real-time display of prompt/completion/total tokens and the active model.',
      'Pedagogical feedback: the tutor periodically provides light corrections and phrasing suggestions.',
    ],
    stack: [
      { area: 'Frontend', techs: 'Next.js 16, React 19, TypeScript, Tailwind CSS' },
      { area: 'Backend', techs: 'FastAPI, Python' },
      { area: 'Real-time', techs: 'Native WebSocket' },
      { area: 'LLM', techs: 'OpenRouter / Moonshot (OpenAI-compatible)' },
      { area: 'Audio', techs: 'Web Speech API (browser)' },
    ],
    results: [
      'Voice conversation loop < 500 ms from end of speech to start of streamed response.',
      '100% local app (no auth, no cloud database), minimal friction for learning.',
    ],
    screenshots: [
      '/captures/langpal/1.png',
      '/captures/langpal/2.png',
    ],
  },
  {
    slug: 'clawcore',
    title: 'ClawCore',
    shortDes: 'Local-first AI assistant runtime with hybrid memory, Reason/Act loops, multi-interfaces, and multi-provider LLM support.',
    category: 'AI & Agents',
    tags: ['Python', 'FastAPI', 'Vector Memory', 'Telegram API'],
    repo: 'https://github.com/HebhebJ/clawcore-ai-assistant-v1',
    link: 'https://github.com/HebhebJ/clawcore-ai-assistant-v1',
    gradient: 'from-fuchsia-400/20 via-pink-400/10 to-transparent',
    accent: 'fuchsia-400',
    fullDescription:
      'A local-first AI assistant runtime based on workspaces, with persistent memory, vector retrieval, structured Reason/Act loops, and tool orchestration.',
    highlights: [
      'Workspace-driven architecture: each agent loads its configuration from markdown files (AGENT.md, SOUL.md, TOOLS.md, BOOTSTRAP.md) and maintains its own context, memory, and history.',
      'Native memory: hybrid memory system (vector + keyword) with local JSONL storage, automatic session distillation, and contextual retrieval of facts and notes.',
      'Reason/Act loop: structured reasoning and tool execution cycle with configurable limits (steps, tool calls), automatic retry on malformed output, and state persistence.',
      'Tool system: secure tool registry (list_files, read_file, search_web, read_url, get_datetime) with workspace-level access policy (allow / deny).',
      'Multi-interfaces: FastAPI API (POST /chat), interactive CLI, and Telegram integration (webhook + commands).',
      'Multi-provider LLM: unified support for OpenRouter, OpenAI, Kimi (Moonshot), local Ollama, and offline mock mode.',
    ],
    stack: [
      { area: 'Runtime', techs: 'Python 3.10+, FastAPI' },
      { area: 'LLM', techs: 'OpenAI-compatible API (OpenRouter, Kimi, OpenAI, Ollama)' },
      { area: 'Memory', techs: 'JSONL embeddings + hybrid retrieval' },
      { area: 'Interfaces', techs: 'REST API, CLI, Telegram Bot API' },
      { area: 'Auth', techs: 'API tokens, secrets via .env' },
    ],
    results: [
      'Agent capable of maintaining long context across multiple sessions via incremental summarization and vector memory.',
      '100% offline operation possible via mock provider for testing without token consumption.',
    ],
    screenshots: [],
  },
  {
    slug: 'clipper-cli',
    title: 'Clipper-CLI',
    shortDes: 'Desktop app + AI pipeline for short-form video generation. Auto-subtitles, AI script generation, vertical rendering.',
    category: 'AI & Agents',
    tags: ['Electron', 'React', 'FastAPI', 'FFmpeg', 'Whisper'],
    repo: 'https://github.com/HebhebJ/Clipper-CLI',
    link: 'https://github.com/HebhebJ/Clipper-CLI',
    gradient: 'from-amber-400/20 via-orange-400/10 to-transparent',
    accent: 'amber-400',
    fullDescription:
      'A local-first toolkit for producing short-form videos (vertical 9:16 format). Composed of a desktop app (Electron) for manual editing and a Python microservices pipeline for automatic AI video generation.',
    highlights: [
      'Desktop Clipper: Electron + React app with local preview, timeline, manual trimming (start/end), automatic equal-segment splitting, aspect ratio presets (original / TikTok 9:16), configurable text overlays (position, size, color, background), and local subtitle pipeline (WAV extraction → Whisper.cpp transcription → SRT burn into MP4).',
      'AI Video Factory: orchestrated FastAPI microservices pipeline — script + scene structure generation via Ollama (llama3), voice synthesis via Piper, SRT alignment, and final vertical render with burned subtitles (slideshow or solid background).',
      'Orchestrator: single POST /generate-video endpoint triggering the script → voice → render chain.',
      'CLI mode: Node.js clipper.js script accepting JSON config for automatic clip extraction.',
    ],
    stack: [
      { area: 'Desktop', techs: 'Electron, React, Node.js, FFmpeg' },
      { area: 'AI Factory', techs: 'Python, FastAPI, Ollama (llama3), Piper TTS, Whisper.cpp' },
      { area: 'Media', techs: 'FFmpeg, SRT, MP4' },
    ],
    results: [
      'End-to-end short video generation pipeline (AI script → voice → render) in ~2-3 minutes for a 45s video.',
      'Functional desktop app for quick editing with auto-generated local subtitles.',
    ],
    screenshots: [],
  },
  {
    slug: 'rate-limited-gateway',
    title: 'Rate-Limited Gateway',
    shortDes: 'Production-grade API Gateway with Redis Token Bucket rate limiting, Resilience4j circuit breaker, and distributed tracing.',
    category: 'Architecture',
    tags: ['Java', 'Spring Cloud Gateway', 'Redis', 'Resilience4j'],
    repo: 'https://github.com/HebhebJ/rate-limited-gateway',
    link: 'https://github.com/HebhebJ/rate-limited-gateway',
    gradient: 'from-rose-400/20 via-red-400/10 to-transparent',
    accent: 'rose-400',
    fullDescription:
      'A production-grade API Gateway built with Spring Cloud Gateway, demonstrating security, resilience, and observability patterns of modern microservices architectures.',
    highlights: [
      'API Key authentication: mandatory validation via X-API-Key header, keys configurable via application.yml.',
      'Distributed rate limiting (Redis): Token Bucket algorithm, Redis persistence for multi-instance consistency, per-API-key limits with standard headers (X-RateLimit-Remaining, etc.).',
      'Circuit Breaker + Fallback: Resilience4j with automatic fallback (HTTP 503) on backend failure or timeout.',
      'Distributed tracing: Correlation ID (X-Correlation-Id) generated and propagated gateway → services → fallback, aligned with OpenTelemetry and export to Jaeger.',
      'Structured JSON logging: JSON-format logs ready for ELK/Loki/Datadog, including correlationId, latency, method, path, and masked API key.',
    ],
    stack: [
      { area: 'Language / Framework', techs: 'Java 17, Spring Boot 3, Spring Cloud Gateway' },
      { area: 'Resilience', techs: 'Resilience4j (Circuit Breaker)' },
      { area: 'Rate Limiting', techs: 'Redis (Token Bucket)' },
      { area: 'Observability', techs: 'Micrometer, OpenTelemetry, Jaeger' },
      { area: 'Logging', techs: 'Logstash Logback Encoder (JSON)' },
    ],
    results: [
      'Resilient gateway tested with backend failure simulation and overload (HTTP 429).',
      'Complete traces visualizable in Jaeger with per-hop latency and circuit breaker behavior.',
    ],
    screenshots: [],
  },
  {
    slug: 'simple-research-agent',
    title: 'Simple Research Agent',
    shortDes: 'Framework-free Python research agent with SSE streaming, React console for real-time observability, and sourced Markdown reports.',
    category: 'AI & Agents',
    tags: ['Python', 'FastAPI', 'React', 'SSE', 'Pydantic'],
    repo: 'https://github.com/HebhebJ/simple-research-agent-v1',
    link: 'https://github.com/HebhebJ/simple-research-agent-v1',
    gradient: 'from-cyan-400/20 via-teal-400/10 to-transparent',
    accent: 'cyan-400',
    fullDescription:
      'A framework-free Python research agent with a typed tool loop, FastAPI backend with SSE streaming, and a React web console for real-time execution observability.',
    highlights: [
      'Structured tool loop: search_web, read_url, list_sources, save_report tools with Pydantic state and decision validation, configurable step limit.',
      'Real-time streaming: FastAPI backend exposing agent events via Server-Sent Events (SSE), allowing the frontend to follow each step live.',
      'React console: Vite + React interface displaying run history, event timeline, generated artifacts, and final Markdown report.',
      'Structured reports: Markdown report generation with cited source tracking, automatic saving to outputs/.',
      'Graceful degradation: multi-provider web search with fallback on blocks or rate limits.',
    ],
    stack: [
      { area: 'Backend', techs: 'Python 3.11, FastAPI, Pydantic' },
      { area: 'LLM', techs: 'Moonshot Kimi (OpenAI-compatible API)' },
      { area: 'Frontend', techs: 'React, Vite' },
      { area: 'Streaming', techs: 'Server-Sent Events (SSE)' },
      { area: 'Tools', techs: 'Multi-provider web search, scraping, report generation' },
    ],
    results: [
      'Automated research with sourced reports in under 2 minutes.',
      'Web console for real-time visualization of steps, tool calls, and token consumption.',
    ],
    screenshots: [
      '/captures/simple-research-agent/1.png',
      '/captures/simple-research-agent/2.png',
    ],
  },
  {
    slug: 'devsecops-platform',
    title: 'DevSecOps Platform',
    shortDes: 'Microservices platform with 6 services, Spring Cloud Config, API Gateway, Docker, and Kubernetes manifests.',
    category: 'Architecture',
    tags: ['Java', 'Spring Boot', 'Docker', 'Kubernetes'],
    repo: 'https://github.com/HebhebJ/devsecops-platform',
    link: 'https://github.com/HebhebJ/devsecops-platform',
    gradient: 'from-lime-400/20 via-green-400/10 to-transparent',
    accent: 'lime-400',
    fullDescription:
      'A microservices platform demonstrating DevOps and security practices applied to the automated build and deployment of interconnected services. Architecture based on Spring Cloud with centralized configuration and API Gateway.',
    highlights: [
      'Microservices architecture: 6 business services (analytics, auth, orders, payments) + config-server + gateway, each containerized and independently deployable.',
      'Centralized configuration: Spring Cloud Config Server for externalized property management across all services.',
      'API Gateway: Spring Cloud Gateway as single entry point with dynamic routing to backend services.',
      'Infrastructure as Code: Kubernetes manifests and/or Docker Compose in the infra/ folder for automated provisioning.',
      'DevSecOps approach: security practices integrated into the build and deployment chain (dependency analysis, secrets management, network policies).',
    ],
    stack: [
      { area: 'Backend', techs: 'Java, Spring Boot, Spring Cloud (Config, Gateway)' },
      { area: 'Containerization', techs: 'Docker, Docker Compose' },
      { area: 'Orchestration', techs: 'Kubernetes manifests' },
      { area: 'Services', techs: 'analytics, auth, orders, payments, gateway, config-server' },
    ],
    results: [
      'Modular platform of 6 independently deployable services with centralized configuration.',
      'Demonstration of distributed architecture patterns, gateway routing, and CI/CD automation.',
    ],
    screenshots: [],
  },
  {
    slug: 'louagelink',
    title: 'LouageLink',
    shortDes: 'Rural shared-taxi booking and payment platform. Built reservation and payment modules with real-time availability.',
    category: 'Web',
    tags: ['Symfony', 'Doctrine', 'MySQL', 'Twig', 'JavaScript'],
    repo: 'https://github.com/BederSaad/PIDEV-GRP3-Symfony-LouageLink',
    link: 'https://github.com/BederSaad/PIDEV-GRP3-Symfony-LouageLink',
    gradient: 'from-indigo-400/20 via-blue-400/10 to-transparent',
    accent: 'indigo-400',
    fullDescription:
      'A web platform for rural shared-taxi (louage) booking and payment. The platform allows passengers to browse itineraries, check real-time vehicle availability, make reservations, and pay online. Administrators manage itineraries, vehicles, and requests via a dashboard including a support chatbot.',
    highlights: [
      'Reservation module (Iheb Jlassi): smooth booking flow with itinerary selection, vehicle choice, real-time availability check, and user reservation tracking.',
      'Payment module (Iheb Jlassi): secure payment system for reservations and subscriptions, transaction tracking, and subscription plan management for frequent travelers.',
      'Authentication & security: secure registration/login system, email password reset, role management (user / admin).',
      'Admin chatbot: integrated chatbot API to automate customer support and admin-side request management.',
      'Responsive design: desktop and mobile adaptive interface with custom CSS variables.',
    ],
    stack: [
      { area: 'Backend', techs: 'PHP 8.x, Symfony 6.4, Doctrine ORM, MySQL' },
      { area: 'Frontend', techs: 'HTML5, CSS3, JavaScript, AJAX, Twig' },
      { area: 'Tools', techs: 'Composer, PDO' },
      { area: 'APIs', techs: 'Chatbot API (admin support)' },
    ],
    results: [
      'Functional rural trip reservation and payment platform, used in the PIDEV 3A project at ESPRIT.',
      'Secure payment module managing both one-time reservations and recurring subscriptions.',
    ],
    screenshots: [],
  },
  {
    slug: 'alzcare',
    title: 'AlzCare',
    shortDes: 'Healthcare platform with 11 microservices, Kubernetes, 14 Jenkins CI/CD pipelines, ML risk prediction, and Keycloak SSO.',
    category: 'Architecture',
    tags: ['Spring Boot', 'Angular', 'Kubernetes', 'Jenkins', 'RabbitMQ'],
    repo: 'https://github.com/HebhebJ/ESPRIT-BACKEND-4SAE1-4EME-ALZCARE',
    link: 'https://github.com/HebhebJ/ESPRIT-BACKEND-4SAE1-4EME-ALZCARE',
    gradient: 'from-teal-400/20 via-emerald-400/10 to-transparent',
    accent: 'teal-400',
    fullDescription:
      'An intelligent Alzheimer management platform built as a capstone academic project at ESPRIT. The system comprises 11 microservices, full Kubernetes deployment, comprehensive CI/CD, and machine learning for risk prediction.',
    highlights: [
      '11 microservices architecture built with Spring Boot and FastAPI, serving an Angular 18 frontend and IoT ESP32-CAM integration.',
      'Kubernetes deployment with 14 Jenkins CI/CD pipelines, SonarCloud quality gates, and Nexus artifact repository.',
      'Machine learning module for Alzheimer risk prediction based on patient data.',
      'Keycloak SSO for centralized authentication across all services.',
      'Polyglot persistence: PostgreSQL, MySQL, and MongoDB for different service needs.',
      'RabbitMQ for asynchronous inter-service communication.',
    ],
    stack: [
      { area: 'Backend', techs: 'Spring Boot, FastAPI' },
      { area: 'Frontend', techs: 'Angular 18' },
      { area: 'DevOps', techs: 'Kubernetes, Jenkins, SonarCloud, Nexus' },
      { area: 'Auth', techs: 'Keycloak SSO' },
      { area: 'Data', techs: 'PostgreSQL, MySQL, MongoDB, RabbitMQ' },
      { area: 'IoT', techs: 'ESP32-CAM' },
    ],
    results: [
      'Fully deployed microservices platform with automated CI/CD and quality gates.',
      'ML-based risk assessment integrated into the patient management workflow.',
    ],
    screenshots: [
      '/captures/alzcare/1.png',
      '/captures/alzcare/2.png',
      '/captures/alzcare/3.png',
      '/captures/alzcare/4.png',
      '/captures/alzcare/5.png',
    ],
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
