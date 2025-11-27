import axios from 'axios';

const INVENTORY_URL = 'http://localhost:8883/api/inventory';
const DASHBOARD_URL = 'http://localhost:8882/api/dashboard';
const SALES_URL = 'http://localhost:8884/api/daily-sales';

// Inventory API
export const inventoryAPI = {
  getAll: () => axios.get(INVENTORY_URL),
  getById: (id) => axios.get(`${INVENTORY_URL}/${id}`),
  create: (item) => axios.post(INVENTORY_URL, item),
  update: (id, item) => axios.put(`${INVENTORY_URL}/${id}`, item),
  delete: (id) => axios.delete(`${INVENTORY_URL}/${id}`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => axios.get(DASHBOARD_URL), 
  getRecentActivity: () => axios.get(`${DASHBOARD_URL}/activity`), 
};

// Sales API
export const salesAPI = {
  getDailySales: (date) => axios.get(SALES_URL), // Controller has getAllSales at root, filtering might be needed or endpoint adjusted
  createSale: (sale) => axios.post(SALES_URL, sale),
  getSalesReport: (startDate, endDate) =>
    axios.get(`${SALES_URL}/report?startDate=${startDate}&endDate=${endDate}`),
};