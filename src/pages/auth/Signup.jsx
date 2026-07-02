import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, CheckCircle, AlertCircle, Shield, Clock } from 'lucide-react';
import { useAuth, validatePassword } from '../../contexts/AuthContext';
import upiQr from '../../assets/upi_qr.png';

export default function Signup() {
  const [step, setStep]         = useState('form'); // 'form' | 'pending'
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [role, setRole]         = useState('student');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [pwdErrors, setPwdErrors] = useState([]);

  const { register } = useAuth();

  const roles = [
    { id: 'student', label: 'Student', color: 'from-cyan-500 to-blue-500' },
    { id: 'faculty', label: 'Faculty', color: 'from-violet-500 to-purple-500' },
    { id: 'admin',   label: 'Admin',   color: 'from-rose-500 to-pink-500' },
  ];

  const pwdCheck = (pwd) => {
    setPwdErrors(validatePassword(pwd));
    setPassword(pwd);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    const errors = validatePassword(password);
    setPwdErrors(errors);
    if (errors.length > 0) return;

    setLoading(true);

    const result = await register({ name, email, password, role });
    setLoading(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    // Go directly to pending — payment handled at SchoolGate (page 1)
    setStep('pending');
  };

  // ── Pending screen (inside same card) ────────────────────────────────────
  if (step === 'pending') return (
    <div className="space-y-5 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 text-amber-500 mx-auto">
        <Clock className="h-9 w-9" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900">Account Created!</h2>
        <p className="text-sm text-slate-500 mt-1">Pending admin approval</p>
      </div>

      {/* Status checklist */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3">
        <div className="flex items-center gap-2.5 text-xs">
          <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
          <span className="text-slate-700 font-medium">Account registered as <span className="font-bold capitalize">{role}</span></span>
        </div>
        <div className="flex items-center gap-2.5 text-xs">
          <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
          <span className="text-slate-700 font-medium">Email: <span className="font-bold text-indigo-600">{email}</span></span>
        </div>
        <div className="flex items-center gap-2.5 text-xs">
          <Clock className="h-4 w-4 text-amber-500 flex-shrink-0" />
          <span className="text-slate-600">Waiting for admin to approve your account</span>
        </div>
      </div>

      {/* Notice about payment */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-xs text-indigo-700 text-left space-y-2">
        <p className="font-bold">⚠️ Payment Required</p>
        <p>Pay <span className="font-bold">₹19</span> to the UPI below so the admin can approve your account:</p>
        <div className="flex justify-center p-2 bg-white rounded border border-slate-200">
          <img src={upiQr} alt="Payment QR Code" className="w-40 h-40 object-contain" />
        </div>
        <p className="text-[10px] text-indigo-500 text-center">Open GPay / PhonePe / Paytm → Send ₹19</p>
      </div>

      <Link to="/auth/login"
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-lg hover:scale-[1.02] transition-all cursor-pointer">
        Go to Login <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );

  // ── Registration form ─────────────────────────────────────────────────────
  return (
    <form className="space-y-5" onSubmit={handleSignup}>
      <div className="text-center mb-2">
        <h2 className="text-xl font-bold text-slate-900">Create your account</h2>
        <p className="text-sm text-slate-500 mt-1">Join CampusOS — admin approval required</p>
      </div>

      {/* Role selection */}
      <div className="grid grid-cols-3 gap-2">
        {roles.map(r => (
          <button key={r.id} type="button" onClick={() => setRole(r.id)}
            className={`py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer relative overflow-hidden ${
              role === r.id
                ? 'border-transparent shadow-lg text-white'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
            }`}>
            {role === r.id && <div className={`absolute inset-0 bg-gradient-to-br ${r.color}`} />}
            <span className="relative z-10">{r.label}</span>
          </button>
        ))}
      </div>

      {/* Name */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">Full Name</label>
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" required value={name} onChange={e => setName(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-4 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="John Doe" />
        </div>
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
          <input type={showPass ? 'text' : 'password'} required value={password} onChange={e => pwdCheck(e.target.value)}
            className={`w-full bg-slate-50 border text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-12 text-sm focus:bg-white transition-all focus:ring-2 ${
              pwdErrors.length > 0 && password.length > 0
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
            }`}
            placeholder="Min 6 chars, 1 upper, 1 number, 1 special" />
          <button type="button" onClick={() => setShowPass(!showPass)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
            {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {/* Password strength indicators */}
        <div className="grid grid-cols-2 gap-1 pt-1">
          {[
            { rule: /[A-Z]/,                                              label: '1 Uppercase' },
            { rule: /[0-9]/,                                              label: '1 Number' },
            { rule: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/,            label: '1 Special char' },
            { rule: /.{6,}/,                                              label: '6+ characters' },
          ].map(({ rule, label }) => {
            const ok = password.length > 0 && rule.test(password);
            return (
              <div key={label} className={`flex items-center gap-1 text-[10px] font-medium ${ok ? 'text-emerald-600' : 'text-slate-400'}`}>
                <CheckCircle className={`h-3 w-3 flex-shrink-0 ${ok ? 'text-emerald-500' : 'text-slate-300'}`} />
                {label}
              </div>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
          <AlertCircle className="h-4 w-4 flex-shrink-0" /> {error}
        </div>
      )}

      <button type="submit" disabled={loading}
        className={`w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-300 btn-press shadow-lg cursor-pointer ${
          loading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-glow hover:scale-[1.02]'
        }`}>
        {loading
          ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating Account...</>
          : <>Create Account <ArrowRight className="h-4 w-4" /></>
        }
      </button>

      <p className="text-center text-xs text-slate-500">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">Sign in</Link>
      </p>
    </form>
  );
}
