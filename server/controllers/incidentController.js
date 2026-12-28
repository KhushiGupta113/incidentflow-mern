const Incident = require('../models/Incident');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const createHttpError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const getIncidents = async (req, res, next) => {
  const filter = {};
  const { status, severity, search } = req.query;

  if (status) filter.status = status;
  if (severity) filter.severity = severity;
  if (search) {
    const searchRegex = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ title: searchRegex }, { service: searchRegex }];
  }

  try {
    const incidents = await Incident.find(filter);
    return res.json(incidents);
  } catch (error) {
    return next(error);
  }
};

const getIncidentStats = async (req, res, next) => {
  try {
    const [total, open, criticalActive, resolved] = await Promise.all([
      Incident.countDocuments(),
      Incident.countDocuments({ status: 'open' }),
      Incident.countDocuments({ severity: 'critical', status: { $ne: 'resolved' } }),
      Incident.countDocuments({ status: 'resolved' }),
    ]);

    return res.json({ total, open, criticalActive, resolved });
  } catch (error) {
    return next(error);
  }
};

const createIncident = async (req, res, next) => {
  try {
    const incident = await Incident.create(req.body);
    return res.status(201).json(incident);
  } catch (error) {
    return next(error);
  }
};

const updateIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!incident) throw createHttpError(404, 'Incident not found');
    return res.json(incident);
  } catch (error) {
    return next(error);
  }
};

const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) throw createHttpError(404, 'Incident not found');

    return res.json(incident);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getIncidents,
  getIncidentStats,
  createIncident,
  updateIncident,
  deleteIncident,
};
