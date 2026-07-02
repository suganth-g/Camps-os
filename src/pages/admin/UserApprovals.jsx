import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Users, CheckCircle, Clock, XCircle, Shield, RefreshCw, CreditCard } from 'lucide-react';

export default function UserApprovals() {
  const { getAllUsers, approveUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('all'); // all | pending | approved

  const refresh = async () => setUsers(await getAllUsers());

  useEffect(() => { refresh(); }, []);

  const handleApprove = async (id) => {
    await approveUser(id);
    refresh();
  };

  const filtered = users.filter(u => {
    if (filter === 'pending')  return u.status === 'pending';
    if (filter === 'approved') return u.status === 'approved';
    return true;
  });

  const pending  = users.filter(u => u.status === 'pending').length;
  const approved = users.filter(u => u.status === 'approved').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-6 text-white shadow-xl">
        <div className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-white/70 text-sm font-medium mb-1">Admin Panel</p>
            <h1 className="text-2xl font-black">User Approvals 🔐</h1>
            <p className="text-white/60 text-sm mt-1">Approve student, faculty & admin accounts</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/10 rounded-xl px-4 py-2.5 text-center backdrop-blur-sm">
              <p className="text-xl font-black">{pending}</p>
              <p className="text-white/60 text-xs">Pending</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2.5 text-center backdrop-blur-sm">
              <p className="text-xl font-black">{approved}</p>
              <p className="text-white/60 text-xs">Approved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter + Refresh */}
      <div className="flex items-center gap-3 flex-wrap">
        {[
          { id: 'all',      label: `All (${users.length})` },
          { id: 'pending',  label: `Pending (${pending})` },
          { id: 'approved', label: `Approved (${approved})` },
        ].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              filter === f.id
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}>
            {f.label}
          </button>
        ))}
        <button onClick={refresh}
          className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50 transition-all cursor-pointer">
          <RefreshCw className="h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      {/* Users list */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <Users className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-semibold">No users found</p>
          <p className="text-slate-400 text-xs mt-1">New signups will appear here</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map(u => (
            <div key={u.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center justify-between gap-4 flex-wrap transition-all hover:shadow-md">
              <div className="flex items-center gap-4 min-w-0">
                <img src={u.avatar} alt={u.name}
                  className="w-12 h-12 rounded-full border-2 border-slate-200 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="font-bold text-slate-800 truncate">{u.name}</p>
                  <p className="text-xs text-slate-500 truncate">{u.email}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {/* Role badge */}
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      u.role === 'admin'   ? 'bg-rose-100 text-rose-700' :
                      u.role === 'faculty' ? 'bg-violet-100 text-violet-700' :
                                            'bg-cyan-100 text-cyan-700'
                    }`}>{u.role.toUpperCase()}</span>
                    {/* Payment badge */}
                    <span className={`text-[10px] font-semibold flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                      u.paymentPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      <CreditCard className="h-2.5 w-2.5" />
                      {u.paymentPaid ? `Paid ₹19` : 'Not Paid'}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {u.status === 'approved' ? (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-700">
                    <CheckCircle className="h-4 w-4" /> Approved
                  </span>
                ) : (
                  <>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-xl text-xs font-semibold text-amber-700">
                      <Clock className="h-4 w-4" /> Pending
                    </span>
                    <button onClick={() => handleApprove(u.id)}
                      className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-indigo-500 to-violet-500 text-white rounded-xl text-xs font-bold cursor-pointer hover:from-indigo-600 hover:to-violet-600 transition-all shadow-sm">
                      <Shield className="h-4 w-4" /> Approve
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-center text-xs text-slate-400">
        Only accounts with payment confirmed can be approved. Once approved, the user can log in.
      </p>
    </div>
  );
}
