import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for work
        </div>

        <h1 className={styles.heading}>
          Hi, I'm <span className={styles.name}>Thien Bach</span>
          <br />
          Web Developer &<br />
          <span className={styles.accent}>UI Designer</span>
        </h1>

        <p className={styles.sub}>
          Passionate about new technologies and building clean, performant web applications.
          I bridge the gap between great design and solid engineering.
        </p>

        <div className={styles.actions}>
          <a href="#projects" className="btn btn-primary">
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>2+</span>
            <span className={styles.statLabel}>Projects Done</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>3+</span>
            <span className={styles.statLabel}>Years Learning</span>
          </div>
        </div>
      </div>

      <div className={styles.blob1} />
      <div className={styles.blob2} />
    </section>
  )
}
