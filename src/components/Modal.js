import { useEffect } from 'react';
import styles from './Modal.module.css';

function inr(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function Modal({ offer, onClose }) {
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const rows = [
    ['Lender',          offer.lender],
    ['Loan Amount',     inr(offer.amount)],
    ['Interest Rate',   `${offer.interest_rate}% p.a.`],
    ['Tenure',          `${offer.tenure_months} months`],
    ['Monthly EMI',     `₹${offer.emi.toLocaleString('en-IN')}`],
    ['Processing Fee',  `₹${offer.processing_fee.toLocaleString('en-IN')}`],
  ];

  return (
    <div className={styles.backdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label="Confirm offer">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.head}>
          <div className={styles.checkCircle}>✓</div>
          <h2 className={styles.title}>Are you sure you want to accept this offer?</h2>
          <p className={styles.sub}>Review details before confirming</p>
        </div>

        <div className={styles.table}>
          {rows.map(([k, v]) => (
            <div className={styles.row} key={k}>
              <span className={styles.rowKey}>{k}</span>
              <span className={styles.rowVal}>{v}</span>
            </div>
          ))}
        </div>

        <p className={styles.notice}>
          By confirming, you authorise Softlend to share your profile with {offer.lender} for processing.
        </p>

        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>Cancel</button>
          <button className={styles.confirm} onClick={onClose}>Confirm</button>
        </div>
      </div>
    </div>
  );
}
