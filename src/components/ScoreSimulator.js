import { useState } from 'react';
import styles from './ScoreSimulator.module.css';

function scoreColor(s) {
  if (s < 650) return 'var(--red)';
  if (s < 750) return 'var(--amber)';
  return 'var(--green)';
}
function scoreLabel(s) {
  if (s < 650) return 'Poor';
  if (s < 750) return 'Fair';
  return 'Good';
}

export default function ScoreSimulator({ factors, currentScore, offers }) {
  const [checked, setChecked] = useState([]);

  const toggle = (id) =>
    setChecked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const gain = factors
    .filter(f => checked.includes(f.id))
    .reduce((s, f) => s + f.estimated_score_gain, 0);

  const projected = currentScore + gain;
  const color      = scoreColor(projected);
  const label      = scoreLabel(projected);
  const pct        = Math.min(((projected - 300) / 600) * 100, 100);

  const unlocked = offers.filter(
    o => o.min_score_required > currentScore && o.min_score_required <= projected
  );

  return (
    <div className={styles.box}>
      <div className={styles.titleRow}>
        <span className={styles.title}>✦ What-If Score Simulator</span>
        <span className={styles.subtitle}>Select actions to see your projected score</span>
      </div>

      {/* Checkboxes */}
      <div className={styles.checks}>
        {factors.map(f => (
          <label
            key={f.id}
            className={`${styles.checkItem} ${checked.includes(f.id) ? styles.checkItemOn : ''}`}
          >
            <input
              type="checkbox"
              className={styles.hidden}
              checked={checked.includes(f.id)}
              onChange={() => toggle(f.id)}
            />
            <span className={`${styles.box2} ${checked.includes(f.id) ? styles.box2On : ''}`}>
              {checked.includes(f.id) && <span className={styles.tick}>✓</span>}
            </span>
            <span className={styles.checkLabel}>{f.factor}</span>
            <span className={styles.checkGain}>+{f.estimated_score_gain} pts</span>
          </label>
        ))}
      </div>

      {/* Result */}
      <div className={styles.result}>
        <div className={styles.scoreRow}>
          <div className={styles.scoreBlock}>
            <span className={styles.sLabel}>Current Score</span>
            <span className={styles.sNum} style={{ color: scoreColor(currentScore) }}>{currentScore}</span>
          </div>
          {gain > 0 && (
            <div className={styles.gain}>
              <span className={styles.plus}>+{gain}</span>
              <span className={styles.gainLbl}>Selected Gain</span>
            </div>
          )}
          <div className={styles.arrow}>→</div>
          <div className={styles.scoreBlock}>
            <span className={styles.sLabel}>Projected Score</span>
            <span className={styles.sNum} style={{ color }}>{projected}</span>
          </div>
          <span
            className={styles.labelBadge}
            style={{ background: `${color}22`, color, border: `1px solid ${color}55` }}
          >
            {label}
          </span>
        </div>

        {/* Progress bar */}
        <div className={styles.barWrap}>
          <div
            className={styles.barFill}
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, var(--red), ${color})`,
            }}
          />
          <div className={styles.thresh} style={{ left: `${((650-300)/600)*100}%` }}>
            <span className={styles.threshLbl}>650</span>
          </div>
          <div className={styles.thresh} style={{ left: `${((700-300)/600)*100}%` }}>
            <span className={styles.threshLbl}>700</span>
          </div>
        </div>

        {/* Newly unlocked offers */}
        {unlocked.length > 0 && (
          <div className={styles.unlockAlert}>
            <span className={styles.unlockEmoji}>🔓</span>
            <div>
              <p className={styles.unlockTitle}>
                You'd unlock {unlocked.length} new offer{unlocked.length > 1 ? 's' : ''}!
              </p>
              {unlocked.map(o => (
                <p key={o.id} className={styles.unlockItem}>
                  {o.lender} — ₹{(o.amount/100000).toFixed(1)}L @ {o.interest_rate}% p.a.
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
