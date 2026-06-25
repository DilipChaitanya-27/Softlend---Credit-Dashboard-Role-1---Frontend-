import styles from './ImprovementCard.module.css';

const IMPACT = {
  high:   { label: 'HIGH',   color: 'var(--red)',   soft: 'var(--red-soft)',   glow: 'var(--red-glow)'   },
  medium: { label: 'MEDIUM', color: 'var(--amber)', soft: 'var(--amber-soft)', glow: 'var(--amber-glow)' },
  low:    { label: 'LOW',    color: 'var(--green)', soft: 'var(--green-soft)', glow: 'var(--green-glow)' },
};

export default function ImprovementCard({ factor, delay = 0 }) {
  const cfg = IMPACT[factor.impact] || IMPACT.low;

  return (
    <div
      className={`${styles.card} fade-up`}
      style={{ animationDelay: `${delay}ms`, borderLeftColor: cfg.color }}
    >
      {/* Header row */}
      <div className={styles.header}>
        <span className={styles.name}>{factor.factor}</span>
        <span
          className={styles.impactBadge}
          style={{
            color:      cfg.color,
            background: cfg.soft,
            boxShadow:  `0 0 0 1px ${cfg.color}44`,
          }}
        >
          {cfg.label}
        </span>
      </div>

      {/* Current → Ideal */}
      <div className={styles.values}>
        <div className={styles.valBlock}>
          <span className={styles.valLabel}>Current</span>
          <span className={styles.valCurrent}>{factor.current_value}</span>
        </div>
        <span className={styles.arrow}>→</span>
        <div className={styles.valBlock}>
          <span className={styles.valLabel}>Ideal</span>
          <span className={styles.valIdeal}>{factor.ideal_value}</span>
        </div>
        <div className={styles.gainBadge}>
          <span>+{factor.estimated_score_gain}</span>
          <span className={styles.gainPts}>pts</span>
        </div>
      </div>

      {/* Action */}
      <div className={styles.action}>
        <span className={styles.actionDot} style={{ background: cfg.color }} />
        <span className={styles.actionText}>{factor.action}</span>
      </div>
    </div>
  );
}
