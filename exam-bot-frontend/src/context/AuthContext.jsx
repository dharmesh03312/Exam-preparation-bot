import React, { createContext, useEffect, useState } from 'react';
import authService from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [access, setAccess] = useState(localStorage.getItem('access') || null);
  const [refresh, setRefresh] = useState(localStorage.getItem('refresh') || null);

  useEffect(() => {
    if (access) {
      authService.setToken(access);
      authService.me().then(setUser).catch(() => {
        setUser(null);
      });
    }
  }, [access]);

  const login = async (username, password) => {
    const tokens = await authService.login(username, password);
    setAccess(tokens.access);
    setRefresh(tokens.refresh);
    localStorage.setItem('access', tokens.access);
    localStorage.setItem('refresh', tokens.refresh);
    authService.setToken(tokens.access);
    const me = await authService.me();
    setUser(me);
  };

  const register = async (data) => {
    await authService.register(data);
  };

  const logout = async () => {
    if (refresh) {
      try { await authService.logout(refresh); } catch (e) {}
    }
    setUser(null);
    setAccess(null);
    setRefresh(null);
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    authService.clearToken();
  };

  return (
    <AuthContext.Provider value={{ user, access, refresh, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}



