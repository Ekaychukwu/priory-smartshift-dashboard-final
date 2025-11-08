import axios from 'axios';
const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

export function setAuthFromStorage() {
  const t = localStorage.getItem('token');
  if (t) api.defaults.headers.common['Authorization'] = `Bearer ${t}`;
}

export async function login(email, password) {
  const { data } = await api.post('/api/auth/login', { email, password });
  if (data?.token) {
    localStorage.setItem('token', data.token);
    api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
  }
  return data;
}

export const fetchShifts = async (org='priory') => {
  const { data } = await api.get(`/api/${org}/shifts`);
  return data;
};

export const fetchMonthlySummary = async (org='priory') => {
  const { data } = await api.get(`/api/${org}/payroll/summary?period=monthly`).catch(() => ({ data: { total_hours: 0, total_cost: 0 } }));
  return data;
};
