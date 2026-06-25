import ScoreGauge from '../components/ScoreGauge';
import ImprovementCard from '../components/ImprovementCard';
import ScoreSimulator from '../components/ScoreSimulator';
import styles from './CreditDashboard.module.css';

export default function CreditDashboard({ data }) {
  const { customer, score_factors, loan_offers } = data;

  const totalGain      = score_factors.reduce((s, f) => s + f.estimated_score_gain, 0);
  const highImpactGain = score_factors
    .filter(f => f.impact === 'high')
    .reduce((s, f) => s + f.estimated_score_gain, 0);
  const potentialScore = customer.cibil_score + totalGain;

  return (
    <div className={styles.page}>
      {/* ── LEFT SIDEBAR ─────────────────────────────── */}
      <aside className={styles.sidebar}>
        {/* Customer profile */}
        <div className={styles.card}>
          <div className={styles.profileTop}>
            <div className={styles.avatar}>{customer.name.charAt(0)}</div>
            <div>
              <h2 className={styles.hello}>Hello, {customer.name}</h2>
              <p className={styles.meta}>
                Customer ID: <strong>{customer.id}</strong>
              </p>
              <p className={styles.meta}>
                Score Updated:{' '}
                <strong>
                  {new Date(customer.score_updated_at).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                  })}
                </strong>
              </p>
            </div>
          </div>
        </div>

        {/* Gauge card */}
        <div className={styles.card}>
          <span className={styles.sectionLabel}>Credit Score</span>
          <ScoreGauge
            score={customer.cibil_score}
            potential={potentialScore}
            updatedAt={customer.score_updated_at}
          />
        </div>

        {/* Health summary */}
        <div className={styles.card}>
          <span className={styles.sectionLabel}>Credit Health Summary</span>
          <div className={styles.summaryGrid}>
            <div className={styles.summaryCell}>
              <span className={styles.sCellLabel}>Current Score</span>
              <span className={styles.sCellVal} style={{ color: 'var(--red)' }}>
                {customer.cibil_score}
              </span>
            </div>
            <div className={styles.summaryCell}>
              <span className={styles.sCellLabel}>Potential Score</span>
              <span className={styles.sCellVal} style={{ color: 'var(--green)' }}>
                {potentialScore}
              </span>
            </div>
            <div className={styles.summaryFull}>
              <span className={styles.gainTag}>+{totalGain} Points Possible</span>
              <p className={styles.gainNote}>
                Fix the {score_factors.filter(f => f.impact === 'high').length} high-impact issues
                to gain <strong>+{highImpactGain} pts</strong> and unlock more offers.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── RIGHT MAIN ──────────────────────────────── */}
      <main className={styles.main}>
        <div className={styles.mainHeader}>
          <h1 className={styles.mainTitle}>Improvement Plan</h1>
          <span className={styles.factorCount}>{score_factors.length} factors identified</span>
        </div>

        <div className={styles.cards}>
          {score_factors.map((f, i) => (
            <ImprovementCard key={f.id} factor={f} delay={i * 90} />
          ))}
        </div>

        {/* Score Simulator (Bonus) */}
        <ScoreSimulator
          factors={score_factors}
          currentScore={customer.cibil_score}
          offers={loan_offers}
        />
      </main>
    </div>
  );
}
