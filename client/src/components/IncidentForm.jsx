import { useState } from 'react'

const initialValues = {
  title: '',
  service: '',
  severity: 'medium',
  status: 'open',
  assignee: '',
  rootCauseNotes: '',
}

function getErrorMessage(error) {
  return error.response?.data?.error || error.message || 'Unable to save this incident.'
}

function IncidentForm({ incident, onSave, onCancel }) {
  const [values, setValues] = useState(() => ({
    ...initialValues,
    ...incident,
    assignee: incident?.assignee || '',
    rootCauseNotes: incident?.rootCauseNotes || '',
  }))
  const [validationErrors, setValidationErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  const updateValue = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setValidationErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
  }

  const submitForm = async (event) => {
    event.preventDefault()
    const errors = {}
    for (const field of ['title', 'service', 'severity', 'status']) {
      if (!String(values[field] || '').trim()) errors[field] = 'This field is required.'
    }
    setValidationErrors(errors)
    if (Object.keys(errors).length) return

    setSaving(true)
    setFormError('')
    try {
      await onSave({
        title: values.title.trim(),
        service: values.service.trim(),
        severity: values.severity,
        status: values.status,
        assignee: values.assignee.trim(),
        rootCauseNotes: values.rootCauseNotes.trim(),
      })
    } catch (error) {
      setFormError(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="incident-form" onSubmit={submitForm} noValidate>
      <div className="form-heading">
        <div className="form-heading-icon" aria-hidden="true">{incident ? '✎' : '+'}</div>
        <div>
          <p className="eyebrow">{incident ? 'UPDATE RECORD' : 'NEW RECORD'}</p>
          <h2>{incident ? 'Edit incident' : 'Create incident'}</h2>
        </div>
      </div>

      {formError && <p className="form-error" role="alert">{formError}</p>}

      <div className="form-field">
        <label htmlFor="incident-title">Incident title <span>*</span></label>
        <input
          id="incident-title"
          name="title"
          value={values.title}
          onChange={updateValue}
          placeholder="e.g. Checkout latency spike"
          aria-invalid={Boolean(validationErrors.title)}
          aria-describedby={validationErrors.title ? 'title-error' : undefined}
        />
        {validationErrors.title && <small id="title-error">{validationErrors.title}</small>}
      </div>

      <div className="form-field">
        <label htmlFor="incident-service">Affected service <span>*</span></label>
        <input
          id="incident-service"
          name="service"
          value={values.service}
          onChange={updateValue}
          placeholder="e.g. Payments API"
          aria-invalid={Boolean(validationErrors.service)}
          aria-describedby={validationErrors.service ? 'service-error' : undefined}
        />
        {validationErrors.service && <small id="service-error">{validationErrors.service}</small>}
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="incident-severity">Severity <span>*</span></label>
          <select
            id="incident-severity"
            name="severity"
            value={values.severity}
            onChange={updateValue}
            aria-invalid={Boolean(validationErrors.severity)}
          >
            <option value="">Choose severity</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          {validationErrors.severity && <small>{validationErrors.severity}</small>}
        </div>
        <div className="form-field">
          <label htmlFor="incident-status">Status <span>*</span></label>
          <select
            id="incident-status"
            name="status"
            value={values.status}
            onChange={updateValue}
            aria-invalid={Boolean(validationErrors.status)}
          >
            <option value="">Choose status</option>
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
          </select>
          {validationErrors.status && <small>{validationErrors.status}</small>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="incident-assignee">Assignee <span className="optional">(optional)</span></label>
        <input
          id="incident-assignee"
          name="assignee"
          value={values.assignee}
          onChange={updateValue}
          placeholder="Name or team"
        />
      </div>

      <div className="form-field">
        <label htmlFor="incident-notes">Root cause notes <span className="optional">(optional)</span></label>
        <textarea
          id="incident-notes"
          name="rootCauseNotes"
          value={values.rootCauseNotes}
          onChange={updateValue}
          placeholder="What happened? Add useful context..."
          rows="3"
        />
      </div>

      <div className="form-actions">
        {incident && (
          <button className="button button-quiet" type="button" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
        <button className="button button-primary" type="submit" disabled={saving}>
          {saving ? 'Saving...' : incident ? 'Save changes' : 'Create incident'}
        </button>
      </div>
    </form>
  )
}

export default IncidentForm
