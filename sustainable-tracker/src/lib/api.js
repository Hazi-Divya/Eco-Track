const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth
  register: async (name, email, password) => {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password })
    });
    return res.json();
  },
  
  login: async (email, password) => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    });
    const result = await res.json();
    if (result.success && result.data?.token) {
      localStorage.setItem('token', result.data.token);
      localStorage.setItem('user', JSON.stringify(result.data.user));
    }
    return result;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getProfile: async () => {
    const res = await fetch(`${API_URL}/profile`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Activities
  addActivity: async (category, activity_type, value, unit) => {
    const res = await fetch(`${API_URL}/activity/add`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ category, activity_type, value, unit })
    });
    return res.json();
  },

  getActivities: async () => {
    const res = await fetch(`${API_URL}/activity/list`, {
      headers: getHeaders()
    });
    return res.json();
  },

  deleteActivity: async (id) => {
    const res = await fetch(`${API_URL}/activity/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },

  // Analytics
  getSummary: async () => {
    const res = await fetch(`${API_URL}/analytics/summary`, {
      headers: getHeaders()
    });
    return res.json();
  },

  getMonthlyAnalytics: async () => {
    const res = await fetch(`${API_URL}/analytics/monthly`, {
      headers: getHeaders()
    });
    return res.json();
  },
  
  getDailyAnalytics: async () => {
    const res = await fetch(`${API_URL}/analytics/daily`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Suggestions
  getSuggestions: async () => {
    const res = await fetch(`${API_URL}/suggestions`, {
      headers: getHeaders()
    });
    return res.json();
  },
  
  // Settings
  updateSettings: async (settingsData) => {
    const res = await fetch(`${API_URL}/settings/update`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(settingsData)
    });
    const result = await res.json();
    if (result.success && result.data) {
      localStorage.setItem('user', JSON.stringify(result.data));
    }
    return result;
  }
};
