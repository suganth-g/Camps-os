import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Mail, Lock, ArrowRight, UserCircle, Shield, BookOpen,
  Eye, EyeOff, AlertCircle, Clock, CheckCircle, RefreshCw, ShieldAlert
} from 'lucide-react';
import upiQr from '../../assets/upi_qr.png';

const roles = [
  { id: 'student', label: 'Student', icon: UserCircle, color: 'from-cyan-500 to-blue-500' },
  { id: 'faculty', label: 'Faculty', icon: BookOpen,    color: 'from-violet-500 to-purple-500' },
  { id: 'admin',   label: 'Admin',   icon: Shield,      color: 'from-rose-500 to-pink-500' },
];

export default function Login() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole]         = useState('student');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  // Inline state after login attempt
  const [loginState, setLoginState] = useState('idle'); // 'idle' | 'pending_approval' | 'payment_required'

  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoginState('idle');
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));

    const result = login(email, password, role);
    setLoading(false);

    if (result.success) {
      navigate(`/${result.user.role}/dashboard`);
      return;
    }

    // Auto-clear password on every failed attempt
    setPassword('');

    if (result.code === 'PENDING_APPROVAL') {
      setLoginState('pending_approval');
      return;
    }

    if (result.code === 'PAYMENT_REQUIRED') {
      setLoginState('payment_required');
      return;
    }

    setError(result.error || 'Invalid email or password.');
  };

  const activeRole = roles.find(r => r.id === role);

  // ── Pending Approval Screen (inline, same card) ──────────────────────────
  if (loginState === 'pending_approval') return (
    <div className="space-y-5 text-center">
      {/* Icon */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 text-amber-500 mx-auto">
        <Clock className="h-9 w-9" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900">Pending Approval</h2>
        <p className="text-sm text-slate-500 mt-1">
          Your account is awaiting admin approval
        </p>
      </div>

      {/* Status card */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-left space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-amber-800 uppercase tracking-wider">Account Status</p>
            <p className="text-sm font-semibold text-amber-700">Waiting for admin to approve</p>
          </div>
        </div>

        <div className="border-t border-amber-200 pt-3 space-y-2">
          <div className="flex items-center gap-2 text-xs text-amber-700">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
            Account created successfully
          </div>
          <div className="flex items-center gap-2 text-xs text-amber-700">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
            Payment of ₹19 confirmed
          </div>
          <div className="flex items-center gap-2 text-xs text-amber-600">
            <Clock className="h-3.5 w-3.5 text-amber-500 flex-shrink-0" />
            Waiting for admin approval...
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed px-2">
        Once the admin approves your account, you can login with your credentials.
        Please check back later.
      </p>

      {/* Try again */}
      <button
        type="button"
        onClick={() => setLoginState('idle')}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
      >
        <RefreshCw className="h-4 w-4" /> Try Login Again
      </button>

      <p className="text-xs text-slate-400">
        Wrong account?{' '}
        <Link to="/auth/signup" className="text-indigo-600 hover:text-indigo-700 font-semibold">
          Create new account
        </Link>
      </p>
    </div>
  );

  // ── Payment Required Screen (inline, same card) ──────────────────────────
  if (loginState === 'payment_required') return (
    <div className="space-y-5 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 text-rose-500 mx-auto">
        <AlertCircle className="h-9 w-9" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900">Payment Required</h2>
        <p className="text-sm text-slate-500 mt-1">Your ₹19 activation fee is not yet paid</p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-lg text-center">
          <ShieldAlert className="w-8 h-8 text-rose-500 mx-auto mb-2" />
          <p className="text-sm text-rose-700">
            Pay <span className="font-bold">₹19</span> to activate your account using the UPI below.
          </p>
        </div>
        <div className="flex justify-center p-2 bg-white rounded-lg border border-slate-200">
          <img src={upiQr} alt="Payment QR Code" className="w-48 h-48 object-contain" />
        </div>
        <p className="text-[10px] text-rose-400 text-center">Open GPay / PhonePe / Paytm → Send ₹19</p>
      </div>

      <button type="button" onClick={() => setLoginState('idle')}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-lg hover:scale-[1.02] transition-all cursor-pointer">
        ← Back to Login
      </button>
    </div>
  );

  // ── Main Login Form ──────────────────────────────────────────────────────
  return (
    <form className="space-y-5" onSubmit={handleLogin}>
      <div className="text-center mb-2">
        <h2 className="text-xl font-bold text-slate-900">Welcome back!</h2>
        <p className="text-sm text-slate-500 mt-1">Sign in to your portal</p>
      </div>

      {/* Role Selection */}
      <div className="grid grid-cols-3 gap-2.5">
        {roles.map(({ id, label, icon: Icon, color }) => (
          <button key={id} type="button" onClick={() => setRole(id)}
            className={`flex flex-col items-center justify-center p-3.5 rounded-xl border transition-all duration-300 group relative overflow-hidden cursor-pointer ${
              role === id ? 'border-transparent shadow-lg' : 'border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100'
            }`}>
            {role === id && <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-90`} />}
            <div className="relative z-10">
              <Icon className={`h-6 w-6 mb-1.5 mx-auto transition-all ${role === id ? 'text-white scale-110' : 'text-slate-400 group-hover:text-slate-600'}`} />
              <span className={`text-xs font-semibold block ${role === id ? 'text-white' : 'text-slate-500 group-hover:text-slate-700'}`}>{label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">Email Address</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-4 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="you@campusos.edu" />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">Password</label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type={showPass ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-12 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="••••••••" />
          <button type="button" onClick={() => setShowPass(!showPass)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
            {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Remember + Forgot */}
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 bg-slate-50 accent-indigo-500" />
          <span className="text-xs text-slate-500">Remember me</span>
        </label>
        <Link to="/auth/forgot-password" className="text-xs text-indigo-600 hover:text-indigo-700 transition-colors font-medium">
          Forgot password?
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Submit */}
      <button type="submit" disabled={loading}
        className={`w-full relative overflow-hidden flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl text-sm font-bold text-white transition-all duration-300 btn-press shadow-lg cursor-pointer ${
          loading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-glow hover:scale-[1.02]'
        } bg-gradient-to-r ${activeRole?.color || 'from-indigo-500 to-violet-500'}`}>
        {loading ? (
          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
        ) : (
          <>Sign in to {role.charAt(0).toUpperCase() + role.slice(1)} Portal <ArrowRight className="h-4 w-4" /></>
        )}
      </button>

      <p className="text-center text-xs text-slate-500">
        Don't have an account?{' '}
        <Link to="/auth/signup" className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">Sign up now</Link>
      </p>
    </form>
  );
}
