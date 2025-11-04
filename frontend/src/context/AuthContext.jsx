import React, { createContext, useContext, useState } from 'react';
import api from '../api/client.js';

const AuthCtx = createContext();

function saveSession({ token, user }) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });

  function signin(payload) {
    saveSession(payload);
    setUser(payload.user);
  }

  async function signup(form) {
    const { data } = await api.post('/auth/signup', form);
    signin(data);
  }

  async function login(form) {
    const { data } = await api.post('/auth/signin', form);
    signin(data);
  }

  function signout() {
    clearSession();
    setUser(null);
  }

  return (
    <AuthCtx.Provider value={{ user, signup, login, signout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  return useContext(AuthCtx);
}
