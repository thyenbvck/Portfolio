import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo}>
          <span className={styles.dot} />
          Portfolio
        </a>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Thien Bach. Built with React & Vite.
        </p>
        <a href="#home" className={styles.backTop} aria-label="Back to top">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
          Top
        </a>
      </div>
    </footer>
  )
}
