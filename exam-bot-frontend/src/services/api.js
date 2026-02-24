import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE || 'http://localhost:8000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access');

  // Don't attach token for register or login requests
  if (
    token &&
    !config.url.includes('/auth/register') &&
    !config.url.includes('/auth/login')
  ) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});



let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  })

  failedQueue = [];
}

api.interceptors.response.use((res) => res, async (error) => {
  const originalRequest = error.config;
  if (error.response && error.response.status === 401 && !originalRequest._retry) {
    if (isRefreshing) {
      return new Promise(function(resolve, reject) {
        failedQueue.push({ resolve, reject })
      }).then(token => {
        originalRequest.headers['Authorization'] = 'Bearer ' + token;
        return api(originalRequest);
      }).catch(err => {
        return Promise.reject(err);
      })
    }

    originalRequest._retry = true;
    isRefreshing = true;

    const refresh = localStorage.getItem('refresh');
    if (!refresh) {
      isRefreshing = false;
      return Promise.reject(error);
    }

    try {
      const { data } = await axios.post((process.env.REACT_APP_API_BASE || 'http://localhost:8000/api') + '/auth/refresh', { refresh });
      localStorage.setItem('access', data.access);
      api.defaults.headers.common['Authorization'] = 'Bearer ' + data.access;
      processQueue(null, data.access);
      return api(originalRequest);
    } catch (err) {
      processQueue(err, null);
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
  return Promise.reject(error);
});

export default api;



