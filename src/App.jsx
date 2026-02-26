import React, { useState, useMemo } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Toolbar from './components/Toolbar'
import GridView from './components/GridView'
import ListView from './components/ListView'
import OrgChart from './components/OrgChart'
import Pagination from './components/Pagination'
import { employees } from './data/employees'
import styles from './App.module.css'

export default function App() {
  const [activeNav, setActiveNav] = useState('people')
  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(100)

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return employees
    return employees.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q) ||
      e.title.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q)
    )
  }, [search])

  const paginated = useMemo(() => {
    const start = (page - 1) * rowsPerPage
    return filtered.slice(start, start + rowsPerPage)
  }, [filtered, page, rowsPerPage])

  function handleSearch(val) {
    setSearch(val)
    setPage(1)
  }

  function handleRowsChange(val) {
    setRowsPerPage(val)
    setPage(1)
  }

  return (
    <div className={styles.app}>
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

      <div className={styles.main}>
        <Topbar title="People" />

        <div className={styles.contentCard}>
          <Toolbar
            search={search}
            onSearch={handleSearch}
            view={view}
            onViewChange={setView}
          />

          <div className={styles.viewArea}>
            {view === 'grid' && <GridView employees={paginated} />}
            {view === 'list' && <ListView employees={paginated} />}
            {view === 'org'  && <OrgChart />}
          </div>

          {view !== 'org' && (
            <Pagination
              total={filtered.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={setPage}
              onRowsChange={handleRowsChange}
            />
          )}
        </div>
      </div>
    </div>
  )
}
