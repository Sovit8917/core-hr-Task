import React, { useState } from 'react'
import { DOT_COLORS } from '../data/employees'
import styles from './EmployeeCard.module.css'

const ROLE_ICONS = {
  gear: '⚙️',
  chart: '📊',
  handshake: '🤝',
  plane: '✈️',
  mic: '🎤',
  megaphone: '📣',
  tools: '🔧',
}

export default function EmployeeCard({ employee }) {
  const [imgError, setImgError] = useState(false)
  const initials = employee.name.split(' ').map(n => n[0]).join('').slice(0, 2)

  return (
    <div className={styles.card}>
      <div className={styles.avatarWrap}>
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
        <div className={styles.roleIcon}>
          {ROLE_ICONS[employee.roleIcon] || '👤'}
        </div>
      </div>

      <div className={styles.name}>{employee.name}</div>
      <div className={styles.title}>{employee.title}</div>

      <div className={styles.dots}>
        {employee.dots.map((color, i) => (
          <span
            key={i}
            className={styles.dot}
            style={{ background: DOT_COLORS[color] }}
          />
        ))}
      </div>
    </div>
  )
}
