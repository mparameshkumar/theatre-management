import axios from 'axios';

// Ensure the API base URL is set correctly
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

// Request interceptor to add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle session expiration
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    
    const errorMessage = error.response?.data?.detail || 
                       error.response?.data?.message || 
                       error.message || 
                       'Network Error';
    
    console.error('API Error:', {
      message: errorMessage,
      status: error.response?.status,
      url: error.config?.url,
    });
    
    return Promise.reject(new Error(errorMessage));
  }
);

export const login = async (username, password) => {
  const formData = new URLSearchParams();
  formData.append('username', username);
  formData.append('password', password);
  
  try {
    const response = await api.post('/api/auth/login', formData.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Canteen APIs
export const fetchCanteens = async () => (await api.get('/api/canteens')).data;
export const fetchStock = async (canteenId) => (await api.get('/api/stock', { params: { canteen_id: canteenId }})).data;
export const updateStock = async (itemId, payload) => {
  try {
    // Extract only the fields that are being updated
    const updateData = {};
    
    // Only include fields that are actually being changed
    if (payload.price !== undefined) updateData.price = parseFloat(payload.price);
    if (payload.quantity !== undefined) updateData.quantity = parseInt(payload.quantity, 10);
    if (payload.item_name !== undefined) updateData.item_name = payload.item_name;
    
    const response = await api.patch(`/api/stock/${itemId}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating stock:', {
      itemId,
      error: error.message,
      response: error.response?.data
    });
    throw error;
  }
};

// Sales APIs
export const getDailySales = async (canteenId, date = '', showType = 'all') => {
  try {
    const response = await api.get(`/api/sales/daily-sales`, {
      params: {
        canteen_id: canteenId,
        ...(date && { sale_date: date }),
        ...(showType && showType !== 'all' && { show_type: showType })
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching daily sales:', error);
    throw error;
  }
};

export const createSale = async (saleData) => {
  try {
    // Ensure all numeric fields are properly converted to numbers
    const formattedData = {
      canteen_id: Number(saleData.canteen_id),
      show_type: saleData.show_type,
      items: saleData.items.map(item => ({
        item_id: Number(item.item_id),
        quantity_sold: Number(item.quantity_sold)
        // Price will be retrieved from stock table on the backend
      }))
    };

    console.log('Creating sale with data:', JSON.stringify(formattedData, null, 2));
    
    const response = await api.post('/api/sales/', formattedData, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    
    // The backend returns an array of sales, but we'll just return the first one
    // since we're only creating one sale at a time in the UI
    const createdSale = Array.isArray(response.data) ? response.data[0] : response.data;
    console.log('Sale created successfully:', createdSale);
    return createdSale;
  } catch (error) {
    console.error('Sale Error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      config: error.config,
    });
    
    // Extract and format error message from response
    const errorData = error.response?.data;
    let errorMessage = 'Failed to create sale';
    
    if (errorData?.detail) {
      if (Array.isArray(errorData.detail)) {
        errorMessage = errorData.detail.map(err => err.msg || JSON.stringify(err)).join('\n');
      } else if (typeof errorData.detail === 'string') {
        errorMessage = errorData.detail;
      } else if (errorData.detail.msg) {
        errorMessage = errorData.detail.msg;
      }
    }
    
    throw new Error(errorMessage);
  }
};

// Other API exports...
export const salesDaily = async (canteenId) => (await api.get('/api/sales/analytics/daily', { params: { canteen_id: canteenId }})).data;
export const salesMonthly = async (canteenId) => (await api.get('/api/sales/analytics/monthly', { params: { canteen_id: canteenId }})).data;
export const salesWeekly = async (canteenId) => (await api.get('/api/sales/analytics/weekly', { params: { canteen_id: canteenId }})).data;
export const fetchSalesHistory = async (canteenId, date = '') => {
  const params = { canteen_id: canteenId };
  if (date) {
    params.date = date;
  }
  return (await api.get('/api/sales/history', { params })).data;
};

export default api;