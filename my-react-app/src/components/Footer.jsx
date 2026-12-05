import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {new Date().getFullYear()} Brent Yram Buce. All rights reserved.</p>
        <nav className={styles.links} aria-label="Social">
          <a href="https://github.com/BuceBrent/MOBPROG-IT252-react-w3schools" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:bpbuce@student.apc.edu.ph">Email</a>
        </nav>
      </div>
    </footer>
  );
}
