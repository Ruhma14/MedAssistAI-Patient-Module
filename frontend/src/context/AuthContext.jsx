import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  loginPatient,
  registerPatient,
  getMyProfile,
  updateMyProfile,
  clearSession,
  restoreSession,
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let alive = true;
    restoreSession()
      .then(patient => { if (alive) setUser(patient); })
      .finally(() => { if (alive) setInitializing(false); });
    return () => { alive = false; };
  }, []);

  const login = async credentials => {
    setLoading(true);
    try {
      const result = await loginPatient(credentials);
      setUser(result.patient);
      return result;
    } finally { setLoading(false); }
  };

  const register = async payload => {
    setLoading(true);
    try {
      const result = await registerPatient(payload);
      setUser(result.patient);
      return result;
    } finally { setLoading(false); }
  };

  const refreshUser = async () => {
    const result = await getMyProfile();
    setUser(result.patient);
    return result.patient;
  };

  const updateUser = async updates => {
    const result = await updateMyProfile(updates);
    setUser(result.patient);
    return result.patient;
  };

  const logout = async () => {
    await clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user, login, register, updateUser, refreshUser, logout,
      loading: loading || initializing,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
