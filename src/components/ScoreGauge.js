import { useEffect, useState } from 'react';
import styles from './ScoreGauge.module.css';

function scoreConfig(score) {
  if (score < 650) return { color: 'var(--red)',   glow: 'var(--red-glow)',   label: 'Poor',  bg: 'var(--red-soft)'   };
  if (score < 750) return { color: 'var(--amber)', glow: 'var(--amber-glow)', label: 'Fair',  bg: 'var(--amber-soft)' };
  return            { color: 'var(--green)', glow: 'var(--green-glow)', label: 'Good',  bg: 'var(--green-soft)' };
}

export default function ScoreGauge({ score, potential, updatedAt }) {
  const [animated, setAnimated] = useState(false);
  const cfg = scoreConfig(score);

  const R = 88;
  const CIRC = 2 * Math.PI * R;
  const ARC  = CIRC * 0.75;           // 270° arc
  const pct  = (score - 300) / 600;   // 300–900 range
  const fill = ARC * Math.min(pct, 1);
  const dash = animated ? `${fill} ${CIRC - fill}` : `0 ${CIRC}`;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(t);
  }, []);

  const fmtDate = new Date(updatedAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <div className={styles.wrapper}>
      <div className={styles.gaugeWrap}>
        <svg width="210" height="210" viewBox="0 0 210 210">
          {/* Track arc */}
          <circle
            cx="105" cy="105" r={R}
            fill="none"
            stroke="var(--bg-surface-3)"
            strokeWidth="14"
            strokeDasharray={`${ARC} ${CIRC - ARC}`}
            strokeDashoffset={CIRC * 0.125}
            strokeLinecap="round"
            transform="rotate(135 105 105)"
          />
          {/* Fill arc */}
          <circle
            cx="105" cy="105" r={R}
            fill="none"
            stroke={cfg.color}
            strokeWidth="14"
            strokeDasharray={dash}
            strokeDashoffset={CIRC * 0.125}
            strokeLinecap="round"
            transform="rotate(135 105 105)"
            style={{
              transition: 'stroke-dasharray 1.3s cubic-bezier(.34,1.56,.64,1)',
              filter: `drop-shadow(${cfg.glow})`,
            }}
          />
          {/* Centre fill */}
          <circle cx="105" cy="105" r="70" fill={cfg.bg} />
        </svg>

        {/* Centre text */}
        <div className={styles.center}>
          <span className={styles.badge} style={{ color: cfg.color }}>{cfg.label}</span>
          <span className={styles.score}>{score}</span>
          <span className={styles.outof}>/ 900</span>
        </div>
      </div>

      {/* Meta strip */}
      <div className={styles.meta}>
        <div className={styles.metaCell}>
          <span className={styles.metaLabel}>Score Type</span>
          <span className={styles.metaVal}>CIBIL</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.metaCell}>
          <span className={styles.metaLabel}>Updated</span>
          <span className={styles.metaVal}>{fmtDate}</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.metaCell}>
          <span className={styles.metaLabel}>Potential</span>
          <span className={styles.metaVal} style={{ color: 'var(--green)' }}>
            {potential} <sup style={{ fontSize: 10 }}>▲</sup>
          </span>
        </div>
      </div>

      {/* Scale labels */}
      <div className={styles.scale}>
        <span style={{ color: 'var(--red)' }}>300</span>
        <span style={{ color: 'var(--amber)' }}>650</span>
        <span style={{ color: 'var(--green)' }}>750</span>
        <span style={{ color: 'var(--green)' }}>900</span>
      </div>
    </div>
  );
}
