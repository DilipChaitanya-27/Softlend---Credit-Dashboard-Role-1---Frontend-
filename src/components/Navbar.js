import { useTheme } from '../context/ThemeContext';
import styles from './Navbar.module.css';

export default function Navbar({ activePage, setActivePage, customerName }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <div className={styles.logoMark}>S</div>
        <span className={styles.brandName}>Softlend</span>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activePage === 'dashboard' ? styles.tabActive : ''}`}
          onClick={() => setActivePage('dashboard')}
        >
          <span className={styles.tabIcon}>◉</span>
          Credit Dashboard
        </button>
        <button
          className={`${styles.tab} ${activePage === 'offers' ? styles.tabActive : ''}`}
          onClick={() => setActivePage('offers')}
        >
          <span className={styles.tabIcon}>⊞</span>
          Loan Offers
        </button>
      </div>

      <div className={styles.right}>
        <button
          className={styles.themeBtn}
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <div className={styles.userPill}>
          <div className={styles.avatar}>{customerName?.charAt(0)}</div>
          <span className={styles.userName}>{customerName}</span>
        </div>
      </div>
    </nav>
  );
}
