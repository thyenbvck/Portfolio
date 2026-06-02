import styles from './About.module.css'

const skills = [
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'React Native', 'TailwindCSS', 'ShadcnUI', 'MUI'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Java (Spring)', 'Go (Gin)', 'PHP', 'C++', 'PostgreSQL'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Git', 'GitHub', 'Docker', 'Kubernetes', 'Keycloak', 'Oracle'],
  },
  {
    category: 'Design & Others',
    items: ['Figma', 'CapCut', 'Claude AI', 'Scrum'],
  },
]

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <span className="section-label">About Me</span>
          <h2 className="section-title">Designing & Building<br />for the Web</h2>
          <p className={styles.bio}>
            I'm a final-year Computer Science student at Ho Chi Minh City University of Technology (HCMUT),
            specializing in Software Engineering. Currently working as a Software Developer at AutomationLand Company.
          </p>
          <p className={styles.bio}>
            I'm enthusiastic about new technologies and always eager to explore and learn.
            With strong communication skills, I enjoy collaborating in teams and delivering
            clean, user-focused digital experiences.
          </p>

          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div>
                <p className={styles.timelineRole}>Software Developer</p>
                <p className={styles.timelinePlace}>AutomationLand Company</p>
                <p className={styles.timelineDate}>Jun 2025 – Apr 2026</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div>
                <p className={styles.timelineRole}>B.Sc. Computer Science — Software Engineering</p>
                <p className={styles.timelinePlace}>HCMUT — Ho Chi Minh City University of Technology</p>
                <p className={styles.timelineDate}>2022 – 2026</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.skills}>
          {skills.map(group => (
            <div key={group.category} className={styles.skillGroup}>
              <h3 className={styles.skillCategory}>{group.category}</h3>
              <div className={styles.skillList}>
                {group.items.map(skill => (
                  <span key={skill} className={styles.skillPill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}

          <div className={styles.certGroup}>
            <h3 className={styles.skillCategory}>Certificates</h3>
            <div className={styles.certList}>
              <div className={styles.certItem}>
                <span className={styles.certBadge}>Mar 2025</span>
                <span>Software Development with Scrum</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
