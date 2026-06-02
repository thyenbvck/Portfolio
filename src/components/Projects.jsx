import styles from './Projects.module.css'

const projects = [
  {
    title: 'Task Management With AI',
    description:
      'Graduation project — an intelligent task management system integrated with AI, supporting both individuals and organizations. Features OAuth 2.0 authentication, microservices architecture, and Kubernetes deployment.',
    tags: ['React', 'TypeScript', 'TailwindCSS', 'Java Spring', 'Go', 'PostgreSQL', 'Docker', 'Kubernetes', 'Keycloak'],
    color: '#dbeafe',
    icon: '🤖',
    live: 'http://mytms.duckdns.org/',
    period: 'Feb 2024 – Apr 2025',
    figma: null,
  },
  {
    title: 'NFC Project — AutomationLand',
    description:
      'Team project at AutomationLand — built an NFC card scanning system for identity recognition and access management in real estate. Designed the UI, integrated authentication and attendance features, and connected REST APIs.',
    tags: ['React', 'NFC', 'UI Design', 'REST API', 'Figma', 'Responsive'],
    color: '#dcfce7',
    icon: '📡',
    live: 'http://app-nfc.automationland.vn/',
    period: 'Sep 2024 – Dec 2024',
    figma: 'https://www.figma.com/design/sWB4cxcPtSXwL77MsNZu59/NFCPROJECT',
    inProgress: true,
  },
]

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
    </svg>
  )
}

function FigmaIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z"/>
      <path d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z"/>
      <path d="M4 4c0-2.208 1.792-4 4-4h4v8H8C5.792 8 4 6.208 4 4z"/>
      <path d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z"/>
      <path d="M20 12c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4z"/>
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="section-label">Projects</span>
            <h2 className="section-title">Things I've Built</h2>
            <p className="section-subtitle">
              Real-world projects showcasing my skills in full-stack development, UI design, and system architecture.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.title} className={styles.card}>
              <div className={styles.cardIcon} style={{ background: project.color }}>
                <span>{project.icon}</span>
                {project.period && (
                  <span className={styles.period}>{project.period}</span>
                )}
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardTitleRow}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  {project.inProgress && (
                    <span className={styles.inProgressBadge}>In Development</span>
                  )}
                </div>
                <p className={styles.cardDesc}>{project.description}</p>

                <div className={styles.tags}>
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className={styles.cardFooter}>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={styles.iconBtn}>
                  <ExternalIcon />
                  Live Demo
                </a>
                {project.figma && (
                  <a href={project.figma} target="_blank" rel="noopener noreferrer" className={styles.iconBtn}>
                    <FigmaIcon />
                    Figma
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
