const statCards = [
  { key: 'total', label: 'Total incidents', tone: 'slate', icon: '▦' },
  { key: 'open', label: 'Open', tone: 'blue', icon: '◷' },
  { key: 'criticalActive', label: 'Critical active', tone: 'red', icon: '!' },
  { key: 'resolved', label: 'Resolved', tone: 'green', icon: '✓' },
]

function StatsBar({ stats, loading }) {
  return (
    <section className="stats-grid" aria-label="Incident summary">
      {statCards.map((card) => (
        <article className="stat-card" key={card.key}>
          <div className={`stat-icon stat-icon-${card.tone}`} aria-hidden="true">
            {card.icon}
          </div>
          <div className="stat-copy">
            <p>{card.label}</p>
            {loading ? (
              <span className="stat-skeleton" aria-label="Loading" />
            ) : (
              <strong>{stats[card.key] ?? 0}</strong>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}

export default StatsBar
