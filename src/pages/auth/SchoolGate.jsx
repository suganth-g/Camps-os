import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { School, User, Lock, ArrowRight, CheckCircle, ArrowLeft, Eye, EyeOff, QrCode, Smartphone, Wallet } from 'lucide-react';
import upiQr from '../../assets/upi_qr.png';

const UPI_ID = '9361872943@superyes';
const AMOUNT = 19;

export default function SchoolGate() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [schoolName, setSchoolName]       = useState('');
  const [schoolUserId, setSchoolUserId]   = useState('');
  const [password, setPassword]           = useState('');
  const [showPass, setShowPass]           = useState(false);
  const [loading, setLoading]             = useState(false);
  const [success, setSuccess]             = useState(false);
  const navigate = useNavigate();

  // Payment states
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod]       = useState('qr');
  const [upiId, setUpiId]                       = useState('');
  const [paymentStatus, setPaymentStatus]       = useState('idle'); // idle | processing | success
  const [timer, setTimer]                       = useState(300);

  useEffect(() => {
    let interval;
    if (showPaymentModal && paymentStatus === 'processing' && timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [showPaymentModal, paymentStatus, timer]);

  const formatTimer = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegistering) {
      setShowPaymentModal(true);
      setPaymentStatus('idle');
      setTimer(300);
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    setSuccess(true);
    await new Promise(r => setTimeout(r, 700));
    localStorage.setItem('campusos_school_name', schoolName || 'Demo University');
    localStorage.setItem('campusos_school_verified', 'true');
    navigate('/auth/login');
  };

  const handlePaymentSubmit = () => {
    setPaymentStatus('processing');
    setTimeout(() => {
      setPaymentStatus(curr => {
        if (curr === 'processing') { triggerSuccessFlow(); return 'success'; }
        return curr;
      });
    }, 5000);
  };

  const triggerSuccessFlow = async () => {
    setPaymentStatus('success');
    await new Promise(r => setTimeout(r, 1500));
    setShowPaymentModal(false);
    setSuccess(true);
    await new Promise(r => setTimeout(r, 900));
    localStorage.setItem('campusos_school_name', schoolName || 'Demo University');
    localStorage.setItem('campusos_school_verified', 'true');
    navigate('/auth/signup');
  };

  // ── Payment modal view ───────────────────────────────────────────────────
  if (showPaymentModal) return (
    <div className="space-y-5 animate-slide-up">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900">CampusOS Gateway</h3>
          <p className="text-[11px] text-slate-500">Secure UPI Payment – ₹{AMOUNT}</p>
        </div>
        <button onClick={() => setShowPaymentModal(false)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs text-slate-600 hover:text-slate-900 transition-colors cursor-pointer">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
      </div>

      {paymentStatus === 'idle' && (
        <div className="space-y-5">
          {/* Amount card */}
          <div className="bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl p-4 text-white flex justify-between items-center">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider opacity-75 block">Register Institution</span>
              <span className="text-sm font-bold block mt-0.5 max-w-[150px] truncate">{schoolName || 'Your Institution'}</span>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black">₹{AMOUNT}</span>
              <span className="text-[10px] opacity-70 block">one-time setup</span>
            </div>
          </div>

          {/* Payment method tabs */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">Select Payment Method</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'qr',      label: 'Scan QR Code', icon: <QrCode className="h-4 w-4" /> },
                { id: 'gpay',    label: 'Google Pay',   icon: <div className="w-4 h-4 rounded bg-white border border-slate-300 flex items-center justify-center font-bold text-[#1a73e8] text-[8px]">G</div> },
                { id: 'phonepe', label: 'PhonePe',      icon: <div className="w-4 h-4 rounded bg-purple-600 flex items-center justify-center font-bold text-white text-[7px]">PE</div> },
                { id: 'paytm',   label: 'Paytm',        icon: <div className="w-4 h-4 rounded bg-[#00baf2] flex items-center justify-center font-bold text-white text-[6px]">Pay</div> },
              ].map(m => (
                <button key={m.id} type="button" onClick={() => setPaymentMethod(m.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    paymentMethod === m.id
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}>
                  {m.icon} {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
            {paymentMethod === 'qr' ? (
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="bg-white p-2 rounded-xl shadow border border-slate-100">
                  <img src={upiQr} alt="UPI QR Code" className="w-44 h-44 object-contain" />
                </div>
                <p className="text-[11px] text-slate-600">
                  Scan with GPay / PhonePe / Paytm · Pay <strong>₹{AMOUNT}</strong>
                </p>
                <p className="text-[10px] text-slate-400 font-mono">{UPI_ID}</p>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-600">
                  {paymentMethod === 'gpay' ? 'Google Pay UPI ID' : paymentMethod === 'phonepe' ? 'PhonePe UPI ID' : 'Paytm Mobile / UPI ID'}
                </label>
                <div className="bg-white border border-slate-200 rounded-xl p-3 font-mono text-sm font-bold text-indigo-600 text-center">
                  {UPI_ID}
                </div>
                <p className="text-[10px] text-slate-400 text-center">Send ₹{AMOUNT} to the above UPI ID from your app</p>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input type="text" value={upiId} onChange={e => setUpiId(e.target.value)}
                    className="w-full bg-white border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-2 pl-9 pr-4 text-xs focus:border-indigo-500 transition-all"
                    placeholder={`Your ${paymentMethod} UPI ID (optional)`} />
                </div>
              </div>
            )}
          </div>

          <button type="button" onClick={handlePaymentSubmit}
            className="w-full py-3 px-5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg cursor-pointer flex justify-center items-center gap-2">
            <Wallet className="h-4 w-4" />
            {paymentMethod === 'qr' ? 'I have scanned & paid – Continue' : `Pay ₹${AMOUNT} via ${paymentMethod}`}
          </button>
        </div>
      )}

      {paymentStatus === 'processing' && (
        <div className="py-6 text-center space-y-5">
          <div className="relative flex justify-center items-center py-4">
            <div className="absolute w-20 h-20 rounded-full border border-indigo-500/20 animate-ping" />
            <div className="w-16 h-16 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin" />
            <div className="absolute font-bold text-[10px] text-indigo-600">UPI</div>
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">Awaiting UPI Confirmation</h4>
            <p className="text-xs text-slate-500 px-4 leading-relaxed">
              Please approve the payment of <span className="font-semibold text-slate-900">₹{AMOUNT}</span> on your mobile app.
            </p>
          </div>
          <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100 max-w-[160px] mx-auto text-xs text-slate-600 font-mono">
            Expires in: <span className="font-bold text-indigo-600">{formatTimer(timer)}</span>
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <button type="button" onClick={triggerSuccessFlow}
              className="w-full py-2 px-4 rounded-xl text-xs font-bold text-emerald-700 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-all cursor-pointer">
              ✓ Payment Done – Continue
            </button>
            <button type="button" onClick={() => setPaymentStatus('idle')}
              className="text-xs text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
              Cancel & Try Again
            </button>
          </div>
        </div>
      )}

      {paymentStatus === 'success' && (
        <div className="py-6 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 animate-bounce">
            <CheckCircle className="h-9 w-9" />
          </div>
          <h4 className="text-base font-bold text-slate-900">Payment Confirmed!</h4>
          <p className="text-xs text-slate-500">UPI ID: <span className="font-mono text-indigo-600">{UPI_ID}</span></p>
          <div className="text-xs text-emerald-600 font-semibold animate-pulse">Activating Institution...</div>
        </div>
      )}
    </div>
  );

  // ── Success view ─────────────────────────────────────────────────────────
  if (success) return (
    <div className="text-center py-6 space-y-4">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 animate-bounce">
        <CheckCircle className="h-10 w-10" />
      </div>
      <h3 className="text-xl font-bold text-slate-900">
        {isRegistering ? 'Institution Registered!' : 'Portal Connected!'}
      </h3>
      <p className="text-sm text-slate-500">Redirecting...</p>
    </div>
  );

  // ── Main form ────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-slide-up">
      <div className="text-center mb-2">
        <h2 className="text-xl font-bold text-slate-900">
          {isRegistering ? 'Register Your Institution' : 'Connect Institution'}
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {isRegistering
            ? `Register & pay ₹${AMOUNT} to create your campus portal`
            : 'Enter your school credentials to access your portal'
          }
        </p>
      </div>

      {/* School Name */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">School / University Name</label>
        <div className="relative">
          <School className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" required value={schoolName} onChange={e => setSchoolName(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-4 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="e.g. Stanford University" />
        </div>
      </div>

      {/* School User ID */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">
          {isRegistering ? 'Desired School User ID' : 'School User ID'}
        </label>
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" required value={schoolUserId} onChange={e => setSchoolUserId(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-11 pr-4 text-sm focus:border-indigo-500 focus:bg-white transition-all focus:ring-2 focus:ring-indigo-100"
            placeholder="e.g. stanford_admin" />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-600 uppercase tracking-wider">Security Password / Pin</label>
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

      {/* Submit */}
      <button type="submit" disabled={loading}
        className="w-full relative overflow-hidden flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl text-sm font-bold text-white transition-all duration-300 btn-press shadow-lg hover:shadow-glow hover:scale-[1.02] bg-gradient-to-r from-indigo-500 to-violet-500 cursor-pointer">
        {loading ? (
          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Securing...</>
        ) : (
          <>{isRegistering ? `Buy Now – ₹${AMOUNT}` : 'Access Portal'} <ArrowRight className="h-4 w-4" /></>
        )}
      </button>

      {/* Footer toggle */}
      <div className="text-center mt-4">
        {isRegistering ? (
          <button type="button" onClick={() => setIsRegistering(false)}
            className="inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-semibold transition-colors cursor-pointer">
            <ArrowLeft className="h-3 w-3" /> Back to Connect School
          </button>
        ) : (
          <p className="text-xs text-slate-500">
            School not registered?{' '}
            <button type="button" onClick={() => setIsRegistering(true)}
              className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors cursor-pointer">
              Create School Account
            </button>
          </p>
        )}
      </div>
    </form>
  );
}
