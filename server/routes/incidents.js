const express = require('express');
const {
  getIncidents,
  getIncidentStats,
  createIncident,
  updateIncident,
  deleteIncident,
} = require('../controllers/incidentController');

const router = express.Router();

router.get('/stats', getIncidentStats);
router.get('/', getIncidents);
router.post('/', createIncident);
router.put('/:id', updateIncident);
router.delete('/:id', deleteIncident);

module.exports = router;
