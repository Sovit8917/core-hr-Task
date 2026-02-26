import React, { useState } from 'react'
import { DOT_COLORS, STATUS_CONFIG } from '../data/employees'
import styles from './ListView.module.css'

function AvatarCell({ employee }) {
  const [imgError, setImgError] = useState(false)
  const initials = employee.name.split(' ').map(n => n[0]).join('').slice(0, 2)

  return (
    <div className={styles.employeeCell}>
      {!imgError ? (
        <img
          src={employee.photo}
          alt={employee.name}
          className={styles.avatar}
          onError={() => setImgError(true)}
        />
      ) : (
        <div className={styles.avatarFallback}>{initials}</div>
      )}
      <div>
        <div className={styles.empName}>{employee.name}</div>
        <div className={styles.empId}>{employee.id}</div>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Inactive
  return (
    <span
      className={styles.badge}
      style={{ background: cfg.bg, color: cfg.color }}
    >
      {status}
    </span>
  )
}

function DotsCell({ dots }) {
  return (
    <div className={styles.dots}>
      {dots.map((color, i) => (
        <span
          key={i}
          className={styles.dot}
          style={{ background: DOT_COLORS[color] }}
        />
      ))}
    </div>
  )
}

const COLUMNS = [
  { key: 'name',       label: 'Employee'   },
  { key: 'department', label: 'Department' },
  { key: 'title',      label: 'Role'       },
  { key: 'status',     label: 'Status'     },
  { key: 'dots',       label: 'Projects'   },
  { key: 'location',   label: 'Location'   },
]

export default function ListView({ employees }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sorted = [...employees].sort((a, b) => {
    if (!sortKey) return 0
    const va = a[sortKey] ?? ''
    const vb = b[sortKey] ?? ''
    return sortDir === 'asc'
      ? String(va).localeCompare(String(vb))
      : String(vb).localeCompare(String(va))
  })

  if (employees.length === 0) {
    return (
      <div className={styles.empty}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
          <line x1="8" y1="6" x2="21" y2="6"/>
          <line x1="8" y1="12" x2="21" y2="12"/>
          <line x1="8" y1="18" x2="21" y2="18"/>
          <line x1="3" y1="6" x2="3.01" y2="6"/>
          <line x1="3" y1="12" x2="3.01" y2="12"/>
          <line x1="3" y1="18" x2="3.01" y2="18"/>
        </svg>
        <p>No employees found</p>
      </div>
    )
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {COLUMNS.map(col => (
              <th
                key={col.key}
                className={styles.th}
                onClick={() => handleSort(col.key)}
              >
                <span className={styles.thInner}>
                  {col.label}
                  <span className={`${styles.sortIcon} ${sortKey === col.key ? styles.sortActive : ''}`}>
                    {sortKey === col.key && sortDir === 'desc' ? '↓' : '↑'}
                  </span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((emp, i) => (
            <tr
              key={emp.id}
              className={styles.row}
              style={{ animationDelay: `${i * 0.02}s` }}
            >
              <td className={styles.td}><AvatarCell employee={emp} /></td>
              <td className={styles.td}>{emp.department}</td>
              <td className={styles.td}><span className={styles.roleText}>{emp.title}</span></td>
              <td className={styles.td}><StatusBadge status={emp.status} /></td>
              <td className={styles.td}><DotsCell dots={emp.dots} /></td>
              <td className={styles.td}>
                <span className={styles.location}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {emp.location}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
