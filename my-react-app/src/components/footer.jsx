import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <nav className={styles.links} aria-label="Social">
          <a href="https://github.com/your-username" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:you@example.com">Email</a>
        </nav>
      </div>
    </footer>
  );
}
