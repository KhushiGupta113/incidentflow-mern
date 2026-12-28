function FilterBar({ filters, onChange }) {
  const updateFilter = (key) => (event) => {
    onChange({ ...filters, [key]: event.target.value })
  }

  return (
    <div className="filter-bar">
      <label className="search-field">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <span className="sr-only">Search title or service</span>
        <input
          type="search"
          value={filters.search}
          onChange={updateFilter('search')}
          placeholder="Search title or service..."
        />
        <kbd>⌘ K</kbd>
      </label>

      <label className="filter-select">
        <span className="sr-only">Filter by status</span>
        <select value={filters.status} onChange={updateFilter('status')}>
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
        </select>
      </label>

      <label className="filter-select">
        <span className="sr-only">Filter by severity</span>
        <select value={filters.severity} onChange={updateFilter('severity')}>
          <option value="">All severities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </label>
    </div>
  )
}

export default FilterBar
