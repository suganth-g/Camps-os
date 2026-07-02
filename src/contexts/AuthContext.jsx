import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// ─── Storage helpers ──────────────────────────────────────────────────────────
const SESSION_KEY = 'campusos_session';
const API_URL = '/api/auth';

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch { return null; }
}

export function validatePassword(pwd) {
  const errors = [];
  if (!/[A-Z]/.test(pwd)) errors.push('At least 1 uppercase letter');
  if (!/[0-9]/.test(pwd)) errors.push('At least 1 number');
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(pwd))
    errors.push('At least 1 special character');
  if (pwd.length < 6) errors.push('Minimum 6 characters');
  return errors;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadSession());

  // Save session when user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [user]);

  // ── Register new user ──────────────────────────────────────────────────────
  const register = async (userData) => {
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const data = await res.json();
      return data;
    } catch (err) {
      return { success: false, error: 'Network error. Backend might be down.' };
    }
  };

  // ── Login ──────────────────────────────────────────────────────────────────
  const login = async (email, password, role) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role }),
      });
      const data = await res.json();
      
      if (data.success) {
        setUser(data.user);
      }
      return data;
    } catch (err) {
      return { success: false, error: 'Network error. Backend might be down.' };
    }
  };

  // ── Admin: get all users ───────────────────────────────────────────────────
  const getAllUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/users`);
      const data = await res.json();
      return data.success ? data.users : [];
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  // ── Admin: approve user ────────────────────────────────────────────────────
  const approveUser = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/approve/${userId}`, { method: 'PUT' });
      const data = await res.json();
      return data.success;
    } catch (err) {
      return false;
    }
  };

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = () => {
    setUser(null);
  };

  // ── Clear everything (for fresh start) ────────────────────────────────────
  const clearAllData = async () => {
    try {
      await fetch(`${API_URL}/users/clear-all`, { method: 'DELETE' });
      setUser(null);
      localStorage.removeItem('campusos_school_name');
      localStorage.removeItem('campusos_school_verified');
    } catch (err) {
      console.error(err);
    }
  };

  // ── Clear only students ───────────────────────────────────────────────────
  const clearAllStudents = async () => {
    try {
      await fetch(`${API_URL}/users/clear-students`, { method: 'DELETE' });
      if (user && user.role === 'student') {
        logout();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // (Optional fallback for markPaymentPaid if used elsewhere, but ideally the backend handles this during approval)
  const markPaymentPaid = async (userId) => {
    // Left as a placeholder if needed, otherwise approveUser handles it
    return true;
  };

  // ── Update user profile ───────────────────────────────────────────────────
  const updateUser = async (updatedFields) => {
    const updated = { ...user, ...updatedFields };
    setUser(updated);
    localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{
      user,
      register,
      login,
      logout,
      updateUser,
      markPaymentPaid,
      approveUser,
      getAllUsers,
      clearAllData,
      clearAllStudents,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
