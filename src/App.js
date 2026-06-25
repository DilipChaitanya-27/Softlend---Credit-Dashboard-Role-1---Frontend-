import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useData } from './hooks/useData';
import Navbar from './components/Navbar';
import CreditDashboard from './pages/CreditDashboard';
import LoanOffers from './pages/LoanOffers';
import Spinner from './components/Spinner';
import styles from './App.module.css';

function AppContent() {
  const [activePage, setActivePage] = useState('dashboard');
  const { data, loading, error, retry } = useData();

  if (loading) {
    return (
      <>
        <Navbar activePage={activePage} setActivePage={setActivePage} customerName="Loading…" />
        <div className={styles.centerState}>
          <Spinner />
          <p className={styles.loadingText}>Fetching your credit profile…</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar activePage={activePage} setActivePage={setActivePage} customerName="—" />
        <div className={styles.centerState}>
          <div className={styles.errorIcon}>⚠</div>
          <h2 className={styles.errorTitle}>Something went wrong</h2>
          <p className={styles.errorMsg}>{error}</p>
          <button className={styles.retryBtn} onClick={retry}>Try Again</button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        customerName={data.customer.name}
      />
      <main className={styles.main}>
        {activePage === 'dashboard' && <CreditDashboard data={data} />}
        {activePage === 'offers'    && <LoanOffers data={data} />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
