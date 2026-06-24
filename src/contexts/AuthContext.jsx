import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// ─── Storage helpers ──────────────────────────────────────────────────────────
const USERS_KEY = 'campusos_users';
const SESSION_KEY = 'campusos_session';

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch { return []; }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch { return null; }
}

// ─── Password validator ───────────────────────────────────────────────────────
export function validatePassword(pwd) {
  const errors = [];
  if (!/[A-Z]/.test(pwd)) errors.push('At least 1 uppercase letter');
  if (!/[0-9]/.test(pwd)) errors.push('At least 1 number');
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(pwd))
    errors.push('At least 1 special character');
  if (pwd.length < 6) errors.push('Minimum 6 characters');
  return errors; // empty = valid
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadSession());

  // ── Register new user ──────────────────────────────────────────────────────
  const register = ({ name, email, password, role, schoolName }) => {
    const users = loadUsers();
    const exists = users.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) return { success: false, error: 'Email already registered.' };

    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password,           // plain-text – fine for a demo app
      role: role || 'student',
      schoolName: schoolName || '',
      status: 'pending',  // 'pending' | 'approved'
      paymentPaid: false,
      createdAt: new Date().toISOString(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff&size=128`,
    };

    users.push(newUser);
    saveUsers(users);
    return { success: true, user: newUser };
  };

  // ── Login ──────────────────────────────────────────────────────────────────
  const login = (emailOrData, password, expectedRole) => {
    // Direct login with object (admin override, etc.)
    if (typeof emailOrData === 'object') {
      const u = emailOrData;
      setUser(u);
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      return { success: true, user: u };
    }

    const email = emailOrData.toLowerCase();
    const users = loadUsers();
    const found = users.find(
      u => u.email === email && u.password === password
    );

    if (!found) return { success: false, error: 'Invalid email or password.' };

    if (expectedRole && found.role !== expectedRole) {
      return {
        success: false,
        error: `Access Denied: This account is registered as a ${found.role}, not a ${expectedRole}.`
      };
    }

    const requiredAmount = 19;
    if (!found.paymentPaid)
      return {
        success: false,
        error: `Payment not completed. Please pay ₹${requiredAmount} to activate your account.`,
        code: 'PAYMENT_REQUIRED',
        userId: found.id,
      };
    if (found.status !== 'approved')
      return {
        success: false,
        error: 'Your account is pending admin approval. Please wait.',
        code: 'PENDING_APPROVAL',
      };

    const sessionUser = { ...found };
    delete sessionUser.password;
    setUser(sessionUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  };

  // ── Mark payment paid ──────────────────────────────────────────────────────
  const markPaymentPaid = (userId) => {
    const users = loadUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx === -1) return false;
    users[idx].paymentPaid = true;
    saveUsers(users);
    return true;
  };

  // ── Admin: approve user ────────────────────────────────────────────────────
  const approveUser = (userId) => {
    const users = loadUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx === -1) return false;
    users[idx].status = 'approved';
    users[idx].paymentPaid = true;
    saveUsers(users);
    return true;
  };

  // ── Admin: get all users ───────────────────────────────────────────────────
  const getAllUsers = () => loadUsers();

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  // ── Clear everything (for fresh start) ────────────────────────────────────
  const clearAllData = () => {
    localStorage.removeItem(USERS_KEY);
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem('campusos_school_name');
    localStorage.removeItem('campusos_school_verified');
    setUser(null);
  };

  // ── Clear only students ───────────────────────────────────────────────────
  const clearAllStudents = () => {
    const users = loadUsers();
    const filtered = users.filter(u => u.role !== 'student');
    saveUsers(filtered);
    if (user && user.role === 'student') {
      logout();
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      register,
      login,
      logout,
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
