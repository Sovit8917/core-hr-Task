import React from 'react'
import styles from './Pagination.module.css'

export default function Pagination({ total, page, rowsPerPage, onPageChange, onRowsChange }) {
  const totalPages = Math.ceil(total / rowsPerPage)
  const start = (page - 1) * rowsPerPage + 1
  const end = Math.min(page * rowsPerPage, total)

  return (
    <div className={styles.bar}>
      <span className={styles.label}>Rows per page:</span>
      <select
        className={styles.select}
        value={rowsPerPage}
        onChange={e => onRowsChange(Number(e.target.value))}
      >
        <option value={25}>25</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
      </select>

      <span className={styles.info}>
        {start}–{end} of {total}
      </span>

      <button
        className={styles.pageBtn}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        title="Previous"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <button
        className={styles.pageBtn}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        title="Next"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </div>
  )
}
