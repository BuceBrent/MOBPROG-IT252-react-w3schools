import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import styles from './Header.module.css';

export default function Header() {
  const { mode, dispatch } = useTheme();
  const cls = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`;
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>Brent Buce | MOBPROG </Link>
        <nav className={styles.nav} aria-label="Main">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/projects" className={cls}>Projects</NavLink>
          <button className={styles.toggle} onClick={() => dispatch({ type: 'TOGGLE' })}>
            {mode === 'light' ? 'Dark' : 'Light'} mode
          </button>
        </nav>
      </div>
    </header>
  );
}

