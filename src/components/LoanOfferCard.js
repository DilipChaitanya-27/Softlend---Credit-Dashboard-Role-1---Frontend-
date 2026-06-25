import { useState } from 'react';
import styles from './LoanOfferCard.module.css';
import Modal from './Modal';

const LENDER_META = {
  'HDFC Bank':    { initials: 'HB', color: '#004c8f' },
  'Bajaj Finserv':{ initials: 'BF', color: '#c0392b' },
  'ICICI Bank':   { initials: 'IB', color: '#e87722' },
};

function inr(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function LoanOfferCard({ offer, customerScore, delay = 0 }) {
  const [showModal, setShowModal] = useState(false);
  const isLocked  = offer.min_score_required > customerScore;
  const gap        = offer.min_score_required - customerScore;
  const meta       = LENDER_META[offer.lender] || { initials: offer.lender.slice(0, 2).toUpperCase(), color: '#6366f1' };

  return (
    <>
      <div
        className={`${styles.card} ${isLocked ? styles.locked : styles.unlocked} fade-up`}
        style={{ animationDelay: `${delay}ms` }}
      >
        {/* Top lock badge */}
        {isLocked && (
          <div className={styles.lockBanner}>
            🔒 Improve by {gap} pts to unlock
          </div>
        )}

        {/* Lender row */}
        <div className={styles.lenderRow}>
          <div
            className={styles.logo}
            style={{ background: isLocked ? 'var(--bg-surface-3)' : meta.color }}
          >
            {meta.initials}
          </div>
          <div className={styles.lenderInfo}>
            <span className={styles.lenderName}>{offer.lender}</span>
            <span className={styles.statusPill}>{offer.status}</span>
          </div>
          <span className={styles.amount}>{inr(offer.amount)}</span>
        </div>

        {/* Stats grid */}
        <div className={styles.grid}>
          <div className={styles.stat}>
            <span className={styles.statLbl}>Interest</span>
            <span className={styles.statVal}>{offer.interest_rate}%</span>
            <span className={styles.statSub}>p.a.</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLbl}>Tenure</span>
            <span className={styles.statVal}>{offer.tenure_months}</span>
            <span className={styles.statSub}>months</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLbl}>EMI</span>
            <span className={styles.statVal}>₹{offer.emi.toLocaleString('en-IN')}</span>
            <span className={styles.statSub}>/month</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLbl}>Fee</span>
            <span className={styles.statVal}>₹{offer.processing_fee.toLocaleString('en-IN')}</span>
            <span className={styles.statSub}>one-time</span>
          </div>
        </div>

        {/* Min score row */}
        <div className={styles.minScore}>
          <span>Min. CIBIL required</span>
          <span style={{ color: isLocked ? 'var(--red)' : 'var(--green)', fontWeight: 700 }}>
            {offer.min_score_required}
          </span>
        </div>

        {/* CTA */}
        <button
          className={`${styles.cta} ${isLocked ? styles.ctaLocked : styles.ctaUnlocked}`}
          disabled={isLocked}
          onClick={() => !isLocked && setShowModal(true)}
          aria-label={isLocked ? `Locked — need ${gap} more points` : `Accept offer from ${offer.lender}`}
        >
          {isLocked ? `🔒 Fix Credit to Unlock — Need +${gap} pts` : 'Accept Offer →'}
        </button>
      </div>

      {showModal && (
        <Modal offer={offer} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
