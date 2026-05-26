const LOCAL_IP = '192.168.11.4';
const PORT = 3001;

export const BASE_URL = `http://${LOCAL_IP}:${PORT}`;

export const ENDPOINTS = {
  expenses:   `${BASE_URL}/expenses`,
  categories: `${BASE_URL}/categories`,
  budget:     `${BASE_URL}/budget`,
  profile:    `${BASE_URL}/profile`,
  health:     `${BASE_URL}/health`,
  reset:      `${BASE_URL}/reset`,
};