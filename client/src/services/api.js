import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/incidents',
});

export const fetchIncidents = (params = {}) => API.get('/', { params });
export const fetchStats = () => API.get('/stats');
export const createIncident = (data) => API.post('/', data);
export const updateIncident = (id, data) => API.put(`/${id}`, data);
export const deleteIncident = (id) => API.delete(`/${id}`);