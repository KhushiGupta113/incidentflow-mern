import { useCallback, useEffect, useRef, useState } from 'react'
import FilterBar from './components/FilterBar'
import IncidentForm from './components/IncidentForm'
import IncidentList from './components/IncidentList'
import StatsBar from './components/StatsBar'
import {
  createIncident,
  deleteIncident,
  fetchIncidents,
  fetchStats,
  updateIncident,
} from './services/api'
import './App.css'

const emptyStats = {
  total: 0,
  open: 0,
  criticalActive: 0,
  resolved: 0,
}

function getErrorMessage(error) {
  return error.response?.data?.error || error.message || 'Something went wrong.'
}

function App() {
  const [incidents, setIncidents] = useState([])
  const [stats, setStats] = useState(emptyStats)
  const [filters, setFilters] = useState({ search: '', status: '', severity: '' })
  const [editingIncident, setEditingIncident] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const requestId = useRef(0)

  const loadDashboard = useCallback(async () => {
    const currentRequest = ++requestId.current
    setLoading(true)
    setError('')

    try {
      const [incidentResponse, statsResponse] = await Promise.all([
        fetchIncidents(filters),
        fetchStats(),
      ])
      if (currentRequest !== requestId.current) return

      setIncidents(incidentResponse.data)
      setStats(statsResponse.data)
    } catch (requestError) {
      if (currentRequest === requestId.current) {
        setError(getErrorMessage(requestError))
      }
    } finally {
      if (currentRequest === requestId.current) setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    let cancelled = false
    Promise.resolve().then(() => {
      if (!cancelled) loadDashboard()
    })
    return () => {
      cancelled = true
      requestId.current += 1
    }
  }, [loadDashboard])

  const handleSave = async (values) => {
    if (editingIncident) {
      await updateIncident(editingIncident._id || editingIncident.id, values)
    } else {
      await createIncident(values)
    }

    setEditingIncident(null)
    await loadDashboard()
  }

  const handleDelete = async (incident) => {
    const confirmed = window.confirm(`Delete "${incident.title}"? This cannot be undone.`)
    if (!confirmed) return

    try {
      await deleteIncident(incident._id || incident.id)
      setEditingIncident((current) =>
        current && (current._id || current.id) === (incident._id || incident.id)
          ? null
          : current,
      )
      await loadDashboard()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="IncidentFlow home">
          <span className="brand-mark" aria-hidden="true">i</span>
          <span>incident<span className="brand-accent">flow</span></span>
        </a>
        <div className="topbar-meta">
          <span className="live-indicator"><span /> Incident operations</span>
          <button
            className="button button-quiet"
            type="button"
            onClick={loadDashboard}
            disabled={loading}
          >
            <span aria-hidden="true">↻</span> Refresh
          </button>
        </div>
      </header>

      <section className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Incident dashboard</h1>
          <p className="page-subtitle">Stay on top of service health and keep your team moving.</p>
        </div>
        <div className="updated-note">
          <span className="updated-dot" />
          Live incident data
        </div>
      </section>

      {error && (
        <div className="error-banner" role="alert">
          <span className="error-icon" aria-hidden="true">!</span>
          <span>{error}</span>
          <button type="button" className="error-retry" onClick={loadDashboard}>Try again</button>
        </div>
      )}

      <StatsBar stats={stats} loading={loading} />

      <section className="workspace">
        <div className="incident-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">INCIDENTS</p>
              <h2>All incidents <span className="count-pill">{incidents.length}</span></h2>
            </div>
          </div>
          <FilterBar filters={filters} onChange={setFilters} />
          <IncidentList
            incidents={incidents}
            loading={loading}
            onEdit={setEditingIncident}
            onDelete={handleDelete}
          />
        </div>

        <aside className="form-panel">
          <IncidentForm
            key={editingIncident?._id || editingIncident?.id || 'new-incident'}
            incident={editingIncident}
            onSave={handleSave}
            onCancel={() => setEditingIncident(null)}
          />
        </aside>
      </section>

      <footer className="app-footer">
        <span>IncidentFlow</span>
        <span>Clarity in every incident.</span>
      </footer>
    </main>
  )
}

export default App
