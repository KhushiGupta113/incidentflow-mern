const assert = require('node:assert/strict');
const test = require('node:test');
const Incident = require('../models/Incident');
const router = require('../routes/incidents');
const errorHandler = require('../middleware/errorHandler');
const {
  getIncidents,
  getIncidentStats,
} = require('../controllers/incidentController');

const createResponse = () => ({
  statusCode: 200,
  body: undefined,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
});

test('getIncidents applies filters and case-insensitive title/service search', async () => {
  const originalFind = Incident.find;
  let receivedFilter;
  Incident.find = async (filter) => {
    receivedFilter = filter;
    return [{ title: 'API outage' }];
  };
  const res = createResponse();

  try {
    await getIncidents(
      { query: { status: 'open', severity: 'critical', search: 'API.' } },
      res,
      assert.fail
    );
  } finally {
    Incident.find = originalFind;
  }

  assert.equal(receivedFilter.status, 'open');
  assert.equal(receivedFilter.severity, 'critical');
  for (const condition of receivedFilter.$or) {
    const searchRegex = condition.title || condition.service;
    assert.equal(searchRegex.source, 'API\\.');
    assert.equal(searchRegex.flags, 'i');
  }
  assert.deepEqual(res.body, [{ title: 'API outage' }]);
});

test('getIncidentStats returns the requested counts', async () => {
  const originalCountDocuments = Incident.countDocuments;
  const counts = [8, 3, 2, 4];
  Incident.countDocuments = async () => counts.shift();
  const res = createResponse();

  try {
    await getIncidentStats({}, res, assert.fail);
  } finally {
    Incident.countDocuments = originalCountDocuments;
  }

  assert.deepEqual(res.body, {
    total: 8,
    open: 3,
    criticalActive: 2,
    resolved: 4,
  });
});

test('stats route is registered before the id route', () => {
  const paths = router.stack
    .filter((layer) => layer.route)
    .map((layer) => layer.route.path);

  assert.ok(paths.indexOf('/stats') < paths.indexOf('/:id'));
});

test('errorHandler returns clean HTTP 400 JSON for Mongoose errors', () => {
  const validationResponse = createResponse();
  errorHandler(
    {
      name: 'ValidationError',
      errors: {
        title: { path: 'title', message: 'Title is required' },
      },
    },
    {},
    validationResponse,
    assert.fail
  );
  assert.equal(validationResponse.statusCode, 400);
  assert.deepEqual(validationResponse.body, {
    error: 'Validation failed',
    details: [{ field: 'title', message: 'Title is required' }],
  });

  const castResponse = createResponse();
  errorHandler(
    { name: 'CastError', path: '_id' },
    {},
    castResponse,
    assert.fail
  );
  assert.equal(castResponse.statusCode, 400);
  assert.deepEqual(castResponse.body, { error: 'Invalid value', field: '_id' });
});
