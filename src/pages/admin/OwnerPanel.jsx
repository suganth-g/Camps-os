import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Shield, CheckCircle, Clock, XCircle, RefreshCw,
  CreditCard, Lock, Eye, EyeOff, LogOut, UserCheck,
  GraduationCap, Trash2, AlertTriangle
} from 'lucide-react';

// ── Owner PIN (change this to your preferred PIN) ──────────────────────────
const OWNER_PIN = '9361';

export default function OwnerPanel() {
  const [unlocked, setUnlocked]   = useState(() => sessionStorage.getItem('owner_unlocked') === 'yes');
  const [pin, setPin]             = useState('');
  const [showPin, setShowPin]     = useState(false);
  const [pinError, setPinError]   = useState('');
  const [users, setUsers]         = useState([]);
  const [filter, setFilter]       = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const { getAllUsers, approveUser, clearAllData, clearAllStudents } = useAuth();
  const refresh = () => setUsers(getAllUsers());

  useEffect(() => { if (unlocked) refresh(); }, [unlocked]);

  const [failedAttempts, setFailedAttempts] = useState(() => Number(localStorage.getItem('owner_pin_failed_attempts') || '0'));
  const [lockoutTime, setLockoutTime]       = useState(() => Number(localStorage.getItem('owner_pin_lockout_until') || '0'));
  const [timeLeft, setTimeLeft]             = useState(0);

  // Handle countdown timer for lockout
  useEffect(() => {
    if (lockoutTime > Date.now()) {
      const interval = setInterval(() => {
        const remaining = Math.max(0, Math.ceil((lockoutTime - Date.now()) / 1000));
        setTimeLeft(remaining);
        if (remaining <= 0) {
          localStorage.removeItem('owner_pin_lockout_until');
          localStorage.setItem('owner_pin_failed_attempts', '0');
          setFailedAttempts(0);
          setLockoutTime(0);
          setPinError('');
        }
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setTimeLeft(0);
    }
  }, [lockoutTime]);

  const isLocked = timeLeft > 0;

  // ── PIN unlock ─────────────────────────────────────────────────────────
  const handleUnlock = (e) => {
    e.preventDefault();
    if (isLocked) return;

    if (pin === OWNER_PIN) {
      sessionStorage.setItem('owner_unlocked', 'yes');
      localStorage.removeItem('owner_pin_failed_attempts');
      localStorage.removeItem('owner_pin_lockout_until');
      setFailedAttempts(0);
      setUnlocked(true);
      setPinError('');
    } else {
      const nextFailed = failedAttempts + 1;
      setFailedAttempts(nextFailed);
      localStorage.setItem('owner_pin_failed_attempts', nextFailed.toString());

      if (nextFailed >= 4) {
        const lockUntil = Date.now() + 30000; // 30 seconds lock
        setLockoutTime(lockUntil);
        localStorage.setItem('owner_pin_lockout_until', lockUntil.toString());
        setPinError('Too many failed attempts. Locked for 30 seconds.');
      } else {
        setPinError(`Incorrect PIN. Try again. (${4 - nextFailed} attempts remaining)`);
      }
      setPin('');
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem('owner_unlocked');
    setUnlocked(false);
    setPin('');
  };

  const handleApprove = (id) => {
    approveUser(id);
    refresh();
  };

  const handleDelete = (id) => {
    const stored = JSON.parse(localStorage.getItem('campusos_users') || '[]');
    const updated = stored.filter(u => u.id !== id);
    localStorage.setItem('campusos_users', JSON.stringify(updated));
    setConfirmDelete(null);
    refresh();
  };

  const pending  = users.filter(u => u.status === 'pending').length;
  const approved = users.filter(u => u.status === 'approved').length;

  const filtered = users.filter(u => {
    if (filter === 'pending')  return u.status === 'pending';
    if (filter === 'approved') return u.status === 'approved';
    if (filter === 'paid')     return u.paymentPaid;
    if (filter === 'unpaid')   return !u.paymentPaid;
    return true;
  });

  // ── PIN Screen ─────────────────────────────────────────────────────────
  if (!unlocked) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-4">
      {/* Animated orbs */}
      <div className="absolute top-[10%] left-[10%] w-72 h-72 rounded-full bg-indigo-600/20 blur-[80px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-72 h-72 rounded-full bg-violet-600/20 blur-[80px] animate-pulse pointer-events-none" />

      <form onSubmit={handleUnlock}
        className="relative w-full max-w-sm bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">

        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg mb-4">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-xl font-black text-white">Owner Panel</h1>
          <p className="text-sm text-white/40 mt-1">CampusOS · Private Access</p>
        </div>

        {/* PIN input */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest">Access PIN</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
            <input
              type={showPin ? 'text' : 'password'}
              value={pin}
              onChange={e => setPin(e.target.value)}
              maxLength={8}
              autoFocus
              placeholder={isLocked ? `LOCKED (${timeLeft}s)` : "Enter PIN"}
              disabled={isLocked}
              className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 rounded-xl py-3 pl-11 pr-12 text-sm focus:border-indigo-500 focus:outline-none transition-all tracking-widest font-mono text-center text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <button type="button" onClick={() => setShowPin(!showPin)} disabled={isLocked}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors cursor-pointer disabled:opacity-30">
              {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {pinError && (
            <p className="text-xs text-rose-400 font-medium flex items-center gap-1.5 justify-center">
              <XCircle className="h-3.5 w-3.5" /> {pinError}
            </p>
          )}
        </div>

        <button type="submit" disabled={isLocked}
          className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 shadow-lg transition-all cursor-pointer hover:scale-[1.02] disabled:from-slate-800 disabled:to-slate-700 disabled:text-white/40 disabled:cursor-not-allowed disabled:transform-none">
          {isLocked ? `Locked (${timeLeft}s)` : 'Unlock Panel'}
        </button>

        <p className="text-center text-[10px] text-white/20">This page is only for the site owner</p>
      </form>
    </div>
  );

  // ── Main Panel ─────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-4 sm:p-8">
      {/* Ambient glow */}
      <div className="fixed top-0 left-0 w-80 h-80 rounded-full bg-indigo-600/15 blur-[100px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-80 h-80 rounded-full bg-violet-600/15 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">CampusOS Owner Panel</h1>
              <p className="text-xs text-white/40">Approve accounts · Manage users</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => {
              if (window.confirm('WARNING: This will delete ALL students. Are you sure?')) {
                clearAllStudents();
                refresh();
              }
            }} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-orange-400 border border-orange-500/30 hover:bg-orange-500/10 transition-all cursor-pointer">
              <Trash2 className="h-3.5 w-3.5" /> Clear Students
            </button>
            <button onClick={() => {
              if (window.confirm('WARNING: This will delete ALL users and data. Are you sure?')) {
                clearAllData();
                window.location.href = '/';
              }
            }} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 border border-red-500/30 hover:bg-red-500/10 transition-all cursor-pointer">
              <Trash2 className="h-3.5 w-3.5" /> Reset DB
            </button>
            <button onClick={handleLock}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 border border-rose-500/30 hover:bg-rose-500/10 transition-all cursor-pointer">
              <LogOut className="h-3.5 w-3.5" /> Lock
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Users',  value: users.length,   color: 'from-indigo-500 to-violet-500' },
            { label: 'Pending',      value: pending,        color: 'from-amber-500 to-orange-500' },
            { label: 'Approved',     value: approved,       color: 'from-emerald-500 to-teal-500' },
            { label: 'Payments',     value: users.filter(u => u.paymentPaid).length, color: 'from-cyan-500 to-blue-500' },
          ].map(s => (
            <div key={s.label}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
              <p className={`text-2xl font-black bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>{s.value}</p>
              <p className="text-xs text-white/40 mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {[
            { id: 'all',      label: `All (${users.length})` },
            { id: 'pending',  label: `Pending (${pending})` },
            { id: 'approved', label: `Approved (${approved})` },
            { id: 'paid',     label: 'Paid' },
            { id: 'unpaid',   label: 'Not Paid' },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                filter === f.id
                  ? 'bg-indigo-500 border-indigo-500 text-white shadow-sm'
                  : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white/70'
              }`}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Users list */}
        {filtered.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center backdrop-blur-sm">
            <UserCheck className="h-10 w-10 text-white/20 mx-auto mb-3" />
            <p className="text-white/40 font-semibold">No users found</p>
            <p className="text-white/25 text-xs mt-1">New signups will appear here instantly</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(u => (
              <div key={u.id}
                className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 flex-wrap hover:bg-white/8 transition-all">

                {/* User info */}
                <div className="flex items-center gap-3 min-w-0">
                  <img src={u.avatar} alt={u.name}
                    className="w-11 h-11 rounded-xl border-2 border-white/10 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{u.name}</p>
                    <p className="text-xs text-white/40 truncate">{u.email}</p>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      {/* Role */}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        u.role === 'admin'   ? 'bg-rose-500/20 text-rose-300' :
                        u.role === 'faculty' ? 'bg-violet-500/20 text-violet-300' :
                                              'bg-cyan-500/20 text-cyan-300'
                      }`}>{u.role.toUpperCase()}</span>

                      {/* Payment */}
                      <span className={`text-[10px] font-semibold flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                        u.paymentPaid ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        <CreditCard className="h-2.5 w-2.5" />
                        {u.paymentPaid ? `Paid ₹19` : 'Not Paid'}
                      </span>

                      {/* Date */}
                      <span className="text-[10px] text-white/25">
                        {new Date(u.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    {u.schoolName && (
                      <p className="text-[10px] text-white/30 mt-0.5">🏫 {u.schoolName}</p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                  {u.status === 'approved' ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-xs font-bold text-emerald-300">
                      <CheckCircle className="h-3.5 w-3.5" /> Approved
                    </span>
                  ) : (
                    <>
                      <span className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-500/15 border border-amber-500/25 rounded-xl text-xs font-semibold text-amber-300">
                        <Clock className="h-3.5 w-3.5" /> Pending
                      </span>
                      <button onClick={() => handleApprove(u.id)}
                        className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-indigo-500 to-violet-500 text-white rounded-xl text-xs font-bold cursor-pointer hover:from-indigo-600 hover:to-violet-600 transition-all shadow-lg">
                        <Shield className="h-3.5 w-3.5" /> Approve
                      </button>
                    </>
                  )}

                  {/* Delete */}
                  <button onClick={() => setConfirmDelete(u.id)}
                    className="p-1.5 rounded-xl text-white/20 hover:text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer border border-transparent hover:border-rose-500/20">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-[10px] text-white/20 pb-4">
          CampusOS Owner Panel · Only paid users can be approved · Approved users can login
        </p>
      </div>

      {/* Delete confirm modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-rose-400" />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Delete User?</p>
                <p className="text-xs text-white/40">This action cannot be undone</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setConfirmDelete(null)}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white/60 border border-white/10 hover:bg-white/5 transition-all cursor-pointer">
                Cancel
              </button>
              <button onClick={() => handleDelete(confirmDelete)}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 transition-all cursor-pointer">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
