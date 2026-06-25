import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import LoanOfferCard from '../components/LoanOfferCard';
import styles from './LoanOffers.module.css';

const FILTERS = ['All', 'Unlocked', 'Locked'];

export default function LoanOffers({ data }) {
  const { customer, loan_offers } = data;
  const [filter, setFilter]   = useState('All');
  const [search, setSearch]   = useState('');
  const [debSearch]           = useDebounce(search, 300);

  const unlocked = loan_offers.filter(o => o.min_score_required <= customer.cibil_score).length;
  const locked   = loan_offers.length - unlocked;

  const visible = loan_offers.filter(o => {
    const isUnlocked = o.min_score_required <= customer.cibil_score;
    const matchFilter =
      filter === 'All' ||
      (filter === 'Unlocked' && isUnlocked) ||
      (filter === 'Locked'   && !isUnlocked);
    const matchSearch = o.lender.toLowerCase().includes(debSearch.toLowerCase());
    return matchFilter && matchSearch;
  });

  const allLocked = loan_offers.every(o => o.min_score_required > customer.cibil_score);

  return (
    <div className={styles.page}>
      {/* Page header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Loan Offers</h1>
          <p className={styles.sub}>
            Based on your CIBIL score of{' '}
            <strong style={{ color: 'var(--red)' }}>{customer.cibil_score}</strong>
            {' '}— {' '}
            <span className={styles.unlockPill}>{unlocked} unlocked</span>{' '}
            <span className={styles.lockPill}>{locked} locked</span>
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        {/* Filter buttons */}
        <div className={styles.filterGroup}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            type="text"
            placeholder="Search lender..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
            aria-label="Search lenders"
          />
          {search && (
            <button className={styles.clearBtn} onClick={() => setSearch('')} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>
      </div>

      {/* All locked empty state */}
      {allLocked && filter === 'All' && !search && (
        <div className={styles.emptyBanner}>
          <span className={styles.emptyIcon}>📭</span>
          <h3 className={styles.emptyTitle}>No offers available</h3>
          <p className={styles.emptyText}>
            Improve your credit score to unlock offers.
          </p>
        </div>
      )}

      {/* No results for current filter/search */}
      {!allLocked && visible.length === 0 && (
        <div className={styles.emptyBanner}>
          <span className={styles.emptyIcon}>🔍</span>
          <h3 className={styles.emptyTitle}>No offers match your filters</h3>
          <p className={styles.emptyText}>Try changing the filter or clearing the search.</p>
          <button
            className={styles.resetBtn}
            onClick={() => { setFilter('All'); setSearch(''); }}
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Offer cards grid */}
      {visible.length > 0 && (
        <div className={styles.grid}>
          {visible.map((offer, i) => (
            <LoanOfferCard
              key={offer.id}
              offer={offer}
              customerScore={customer.cibil_score}
              delay={i * 80}
            />
          ))}
        </div>
      )}
    </div>
  );
}
