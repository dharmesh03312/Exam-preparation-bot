import api from './api';

const authService = {
  setToken(token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },
  clearToken() {
    delete api.defaults.headers.common['Authorization'];
  },
  async register({ username, email, password, first_name = "", last_name = "" }) {
    await api.post('/auth/register', {
      username,
      email,
      password,
      first_name,
      last_name,
    });
  },
  
  async login(username, password) {
    const { data } = await api.post('/auth/login', { username, password });
    return data;
  },
  async logout(refresh) {
    await api.post('/auth/logout', { refresh });
  },
  async me() {
    const { data } = await api.get('/auth/me');
    return data;
  }
};

export default authService;



