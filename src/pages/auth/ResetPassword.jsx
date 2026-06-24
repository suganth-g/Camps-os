import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Lock, ArrowLeft, CheckCircle, Save, Eye, EyeOff, Mail } from 'lucide-react';
import { useAuth, validatePassword } from '../../contexts/AuthContext';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(() => searchParams.get('email') || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [pwdErrors, setPwdErrors] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = (pwd) => {
    setPassword(pwd);
    setPwdErrors(validatePassword(pwd));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationErrors = validatePassword(password);
    setPwdErrors(validationErrors);
    if (validationErrors.length > 0) return;

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);

    // Update password in localStorage
    const users = JSON.parse(localStorage.getItem('campusos_users') || '[]');
    const idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (idx === -1) {
      setError('No registered account found with this email.');
      return;
    }

    users[idx].password = password;
    localStorage.setItem('campusos_users', JSON.stringify(users));
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="text-center space-y-4 py-4">
        <div className="relative inline-flex">
          <div className="absolute inset-0 bg-emerald-500 rounded-full blur-xl opacity-30 animate-pulse-slow" />
          <div className="relative w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-2xl">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
        </div>
        <h3 className="text-xl font-black text-slate-900 mt-4">Password Reset!</h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          Your password has been successfully updated. You can now log in with your new password.
        </p>
        <Link
          to="/auth/login"
          className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="text-center mb-2">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Lock className="h-7 w-7 text-white" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Reset Password</h2>
        <p className="text-sm text-slate-500 mt-1 leading-relaxed">
          Enter your email and create a new secure password
        </p>
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">Email Address</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-4 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="you@campusos.edu"
          />
        </div>
      </div>

      {/* New Password */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">New Password</label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type={showPass ? 'text' : 'password'}
            required
            value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-12 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="••••••••"
          />
          <button type="button" onClick={() => setShowPass(!showPass)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
            {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {/* Validation Errors */}
        {pwdErrors.length > 0 && (
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-1.5 mt-2">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Password Requirements</p>
            {['At least 1 uppercase letter', 'At least 1 number', 'At least 1 special character', 'Minimum 6 characters'].map(req => {
              const failed = pwdErrors.includes(req);
              return (
                <div key={req} className="flex items-center gap-1.5 text-xs">
                  <span className={failed ? 'text-slate-300' : 'text-emerald-500 font-semibold'}>
                    {failed ? '○' : '✓'}
                  </span>
                  <span className={failed ? 'text-slate-500' : 'text-slate-700 font-medium'}>
                    {req}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Confirm Password */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">Confirm New Password</label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type={showConfirmPass ? 'text' : 'password'}
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-12 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="••••••••"
          />
          <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
            {showConfirmPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* General Error */}
      {error && (
        <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold rounded-xl text-center">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 transition-all btn-press shadow-lg ${loading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-glow hover:scale-[1.02]'}`}
      >
        {loading ? (
          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Resetting...</>
        ) : (
          <><Save className="h-4 w-4" />Reset Password</>
        )}
      </button>

      <Link
        to="/auth/login"
        className="flex items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to login
      </Link>
    </form>
  );
}
