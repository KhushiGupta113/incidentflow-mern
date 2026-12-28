function formatLabel(value = '') {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function IncidentList({ incidents, loading, onEdit, onDelete }) {
  if (loading && incidents.length === 0) {
    return (
      <div className="incident-list loading-list" aria-live="polite">
        <span className="spinner" />
        Loading incidents...
      </div>
    )
  }

  if (incidents.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">✓</div>
        <h3>No incidents found</h3>
        <p>Try adjusting your filters or create a new incident.</p>
      </div>
    )
  }

  return (
    <div className={`incident-list${loading ? ' is-refreshing' : ''}`} aria-busy={loading}>
      {incidents.map((incident) => {
        const id = incident._id || incident.id
        const severity = (incident.severity || 'low').toLowerCase()
        const status = (incident.status || 'open').toLowerCase()
        return (
          <article className="incident-card" key={id}>
            <div className={`severity-rail severity-${severity}`} />
            <div className="incident-main">
              <div className="incident-title-row">
                <h3>{incident.title}</h3>
                <span className={`badge badge-severity badge-${severity}`}>
                  <span className="badge-dot" /> {formatLabel(severity)}
                </span>
              </div>
              <div className="incident-meta">
                <span className="service-name"><span aria-hidden="true">◈</span> {incident.service}</span>
                {incident.assignee && <span>Assigned to {incident.assignee}</span>}
              </div>
              {incident.rootCauseNotes && (
                <p className="incident-notes">{incident.rootCauseNotes}</p>
              )}
              <div className="incident-bottom">
                <span className={`badge badge-status badge-status-${status}`}>
                  <span className="status-dot" /> {formatLabel(status)}
                </span>
                <div className="incident-actions">
                  <button type="button" onClick={() => onEdit(incident)} aria-label={`Edit ${incident.title}`}>
                    Edit
                  </button>
                  <button
                    className="delete-action"
                    type="button"
                    onClick={() => onDelete(incident)}
                    aria-label={`Delete ${incident.title}`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default IncidentList
