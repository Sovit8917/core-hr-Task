import React from 'react'
import styles from './OrgChart.module.css'

const ORG_DATA = {
  name: 'Sarah Mitchell',
  title: 'CEO',
  photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  children: [
    {
      name: 'Ethan Lee',
      title: 'CTO',
      photo: 'https://randomuser.me/api/portraits/men/32.jpg',
      children: [
        { name: 'Lucas Patel', title: 'Backend Dev', photo: 'https://randomuser.me/api/portraits/men/25.jpg' },
        { name: 'James Wright', title: 'DevOps', photo: 'https://randomuser.me/api/portraits/men/50.jpg' },
      ],
    },
    {
      name: 'Emily Baker',
      title: 'CMO',
      photo: 'https://randomuser.me/api/portraits/women/29.jpg',
      children: [
        { name: 'Mia Johnson', title: 'Content', photo: 'https://randomuser.me/api/portraits/women/35.jpg' },
        { name: 'Olivia Zhang', title: 'Brand', photo: 'https://randomuser.me/api/portraits/women/22.jpg' },
      ],
    },
    {
      name: 'Noah Williams',
      title: 'CFO',
      photo: 'https://randomuser.me/api/portraits/men/36.jpg',
      children: [
        { name: 'Daniel Kim', title: 'Analyst', photo: 'https://randomuser.me/api/portraits/men/41.jpg' },
      ],
    },
    {
      name: 'Ava Thompson',
      title: 'CHRO',
      photo: 'https://randomuser.me/api/portraits/women/75.jpg',
      children: [
        { name: 'Zoe Martin', title: 'Recruiter', photo: 'https://randomuser.me/api/portraits/women/48.jpg' },
      ],
    },
  ],
}

function OrgNode({ node, depth = 0 }) {
  return (
    <div className={styles.nodeWrap}>
      <div className={`${styles.node} ${depth === 0 ? styles.root : ''}`}>
        <img src={node.photo} alt={node.name} className={styles.nodeAvatar} onError={e => e.target.style.display='none'} />
        <div className={styles.nodeName}>{node.name}</div>
        <div className={styles.nodeTitle}>{node.title}</div>
      </div>
      {node.children && node.children.length > 0 && (
        <div className={styles.children}>
          {node.children.map((child, i) => (
            <OrgNode key={i} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function OrgChart() {
  return (
    <div className={styles.container}>
      <OrgNode node={ORG_DATA} />
    </div>
  )
}
