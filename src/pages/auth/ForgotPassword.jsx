import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle, Send } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    navigate(`/auth/reset-password?email=${encodeURIComponent(email)}`);
  };



  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="text-center mb-2">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Mail className="h-7 w-7 text-white" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Forgot Password?</h2>
        <p className="text-sm text-slate-500 mt-1 leading-relaxed">
          Enter your email and we'll send you a secure reset link
        </p>
      </div>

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

      <button
        type="submit"
        disabled={loading}
        className={`w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 transition-all btn-press shadow-lg ${loading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-glow hover:scale-[1.02]'}`}
      >
        {loading ? (
          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
        ) : (
          <><Send className="h-4 w-4" />Send Reset Link</>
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
