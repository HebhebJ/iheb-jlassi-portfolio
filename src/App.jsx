import { useState } from 'react'
import './App.css'
import profileImage from './assets/iheb-profile.jpg'
import cafeImage from './assets/iheb-cafe.jpg'

const proofBlocks = [
  {
    label: 'Backend systems',
    value: 'API design, data flow, auth-aware architecture',
    detail:
      'Most of my strongest work starts from the backend: structured services, maintainable logic, and systems that can keep evolving.',
  },
  {
    label: 'Realtime architecture',
    value: 'Live state, event-driven flows, responsive UX',
    detail:
      'I enjoy products where timing matters — collaborative or live experiences where transport, consistency, and user feedback need to work together.',
  },
  {
    label: 'DevOps workflow',
    value: 'Docker, CI/CD thinking, deployment discipline',
    detail:
      'I care about the path from local development to production: repeatable environments, shipping discipline, and fewer surprises after deploy.',
  },
  {
    label: 'Applied AI',
    value: 'Agent workflows, retrieval, practical automation',
    detail:
      'I’m interested in AI when it improves the product itself — not as decoration, but as a useful system with clear boundaries and behaviour.',
  },
]

const projects = [
  {
    title: 'ClawCore AI Assistant',
    domain: 'Agent systems / developer tooling',
    role: 'Flagship build',
    stack: ['Python', 'Agents', 'Semantic memory', 'Automation'],
    challenge:
      'Built as a local-first assistant runtime focused on tool orchestration, editable agent files, session-aware workflows, and retrieval-backed memory. It matters because it shows real systems thinking across product UX, runtime behaviour, and AI integration.',
    link: 'https://github.com/hebhebJ/clawcore-ai-assistant-v1',
  },
  {
    title: 'Realtime web systems',
    domain: 'Interactive product engineering',
    role: 'Full-stack builder',
    stack: ['Next.js', 'NestJS', 'Socket.IO', 'PostgreSQL'],
    challenge:
      'Exploring applications where users expect immediate feedback and shared state. The interesting part is not “live updates” by itself, but designing backend structure, message flow, and UX that stay coherent under realtime pressure.',
    link: 'https://github.com/hebhebJ',
  },
  {
    title: 'AI-powered content workflows',
    domain: 'Applied AI / backend automation',
    role: 'System design and integration',
    stack: ['LLM workflows', 'Speech tooling', 'Automation', 'Backend services'],
    challenge:
      'Focused on integrating AI into usable product flows instead of demos: connecting model output with backend logic, operational constraints, and interfaces people can actually work with.',
    link: 'https://github.com/hebhebJ',
  },
]

const focusAreas = [
  {
    title: 'Full-stack systems',
    items: ['React and Next.js interfaces', 'Backend services with Node.js / NestJS', 'Data modelling across SQL and NoSQL'],
  },
  {
    title: 'Architecture that survives contact',
    items: ['API design and service boundaries', 'Realtime communication patterns', 'Reliable state and maintainable application flow'],
  },
  {
    title: 'Operations mindset',
    items: ['Docker-based environments', 'CI/CD awareness', 'Delivery habits that reduce friction between build and deploy'],
  },
  {
    title: 'AI as product infrastructure',
    items: ['Agent-oriented workflows', 'Retrieval and memory patterns', 'Automation that supports real user tasks'],
  },
]

const principles = [
  {
    number: '01',
    title: 'Credible over flashy',
    text: 'I’d rather ship a system with clear trade-offs than oversell a concept that breaks the moment usage gets real.',
  },
  {
    number: '02',
    title: 'Backend-first thinking',
    text: 'A strong interface matters, but I usually start by making sure the data flow, service design, and runtime behaviour are sound.',
  },
  {
    number: '03',
    title: 'Build for iteration',
    text: 'The goal is not just version one. I care about codebases and workflows that can keep improving without becoming painful to change.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page-shell">
      <div className="ambient-grid" />
      <div className="ambient-orbit ambient-orbit-left" />
      <div className="ambient-orbit ambient-orbit-right" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Iheb Jlassi home" onClick={closeMenu}>
          <span className="brand-mark">IJ</span>
          <div>
            <strong>Iheb Jlassi</strong>
            <p>Software engineering student · full-stack systems</p>
          </div>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <div className={`topbar-right ${menuOpen ? 'open' : ''}`}>
          <nav className="nav-links">
            <a href="#proof" onClick={closeMenu}>
              Proof
            </a>
            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>
            <a href="#focus" onClick={closeMenu}>
              Focus
            </a>
            <a href="#moments" onClick={closeMenu}>
              Moments
            </a>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>
          <a className="button tertiary topbar-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero panel">
          <div className="hero-copy">
            <span className="eyebrow">Product engineer mindset · backend depth · applied AI</span>
            <h1>
              Building full-stack, realtime, and AI-powered systems with a <span>strong backend spine</span>.
            </h1>
            <p className="lede">
              I’m Iheb Jlassi, a software engineering student focused on building products that feel structured,
              reliable, and ready to grow — from frontend experience to backend architecture, deployment flow,
              and practical AI integration.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="https://github.com/hebhebJ" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                className="button secondary"
                href="https://tn.linkedin.com/in/iheb-jlassi-0763412b7"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <aside className="system-card">
            <div className="profile-visual">
              <img src={profileImage} alt="Iheb Jlassi" />
            </div>

            <div className="system-card-header">
              <span className="status-dot" />
              <p>ENGINEERING PROFILE</p>
            </div>

            <div className="system-metric">
              <span>Primary direction</span>
              <strong>Full-stack systems with realtime and AI layers</strong>
            </div>
            <div className="system-metric">
              <span>Strongest signal</span>
              <strong>ClawCore AI Assistant and agent workflow engineering</strong>
            </div>
            <div className="system-metric">
              <span>Working bias</span>
              <strong>Structured products, shipping discipline, backend clarity</strong>
            </div>
          </aside>
        </section>

        <section id="proof" className="proof-strip panel">
          <div className="section-heading compact">
            <span className="section-label">Proof</span>
            <h2>Evidence blocks, not vague claims.</h2>
          </div>

          <div className="proof-grid">
            {proofBlocks.map((block) => (
              <article className="proof-card" key={block.label}>
                <span>{block.label}</span>
                <h3>{block.value}</h3>
                <p>{block.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects-section panel">
          <div className="section-heading">
            <span className="section-label">Selected projects</span>
            <h2>Three honest signals of how I build.</h2>
            <p>
              I’d rather show credible work with clear context than inflate a long list of “everything apps”.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-topline">
                  <span>{project.domain}</span>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    Open ↗
                  </a>
                </div>

                <h3>{project.title}</h3>

                <dl className="project-meta">
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.stack.join(' · ')}</dd>
                  </div>
                </dl>

                <p>{project.challenge}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="focus" className="focus-section panel">
          <div className="section-heading">
            <span className="section-label">Engineering focus</span>
            <h2>Grouped around how products are actually built.</h2>
          </div>

          <div className="focus-grid">
            {focusAreas.map((area) => (
              <article className="focus-card" key={area.title}>
                <h3>{area.title}</h3>
                <ul>
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="principles-section panel">
          <div className="section-heading">
            <span className="section-label">Working style</span>
            <h2>Three principles behind the way I engineer.</h2>
          </div>

          <div className="principles-grid">
            {principles.map((principle) => (
              <article className="principle-card" key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="moments" className="moments-section panel">
          <div className="moments-image-wrap">
            <img src={cafeImage} alt="Iheb in a casual moment outside coding" />
          </div>

          <div className="moments-copy">
            <span className="section-label">Beyond code</span>
            <h2>Still building, even when I step away from the screen.</h2>
            <p>
              I like engineering culture in real life too — discussions, side projects, and moments where ideas get
              sharper before they become commits.
            </p>
            <div className="moments-tags">
              <span>Student builder</span>
              <span>Systems thinker</span>
              <span>Continuous learner</span>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section panel">
          <div>
            <span className="section-label">Contact / opportunity</span>
            <h2>Open to internships, serious collaborations, and ambitious software work.</h2>
            <p>
              If you’re looking for someone who enjoys backend-heavy product work, realtime systems, DevOps-minded
              delivery, and practical AI integration, let’s talk.
            </p>
          </div>

          <div className="contact-actions">
            <a className="button primary" href="mailto:iheb.jlassi@esprit.tn">
              iheb.jlassi@esprit.tn
            </a>
            <a className="button tertiary" href="https://github.com/hebhebJ" target="_blank" rel="noreferrer">
              GitHub Profile
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer panel">
        <div className="footer-main">
          <div className="footer-brand">
            <strong>Iheb Jlassi</strong>
            <p>Software engineering student building full-stack, realtime, and AI-powered systems.</p>
          </div>

          <div className="footer-links">
            <a href="#top">Top</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <a href="https://github.com/hebhebJ" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://tn.linkedin.com/in/iheb-jlassi-0763412b7" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Iheb Jlassi</span>
          <span>Built with React + Vite</span>
        </div>
      </footer>
    </div>
  )
}

export default App
