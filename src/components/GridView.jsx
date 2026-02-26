import React from 'react'
import EmployeeCard from './EmployeeCard'
import styles from './GridView.module.css'

export default function GridView({ employees }) {
  if (employees.length === 0) {
    return (
      <div className={styles.empty}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        <p>No employees found</p>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {employees.map((emp, i) => (
        <div key={emp.id} style={{ animationDelay: `${i * 0.04}s` }}>
          <EmployeeCard employee={emp} />
        </div>
      ))}
    </div>
  )
}
