import { CheckSquare, AlertTriangle, TrendingUp, Award } from 'lucide-react';

const subjects = [
  { name: 'Data Structures', code: 'CS301', present: 23, absent: 4, total: 27, gradient: 'from-indigo-500 to-violet-500' },
  { name: 'Database Systems', code: 'CS302', present: 19, absent: 3, total: 22, gradient: 'from-cyan-500 to-blue-500' },
  { name: 'Software Engineering', code: 'CS401', present: 18, absent: 5, total: 23, gradient: 'from-amber-500 to-orange-500' },
  { name: 'Machine Learning', code: 'CS405', present: 24, absent: 2, total: 26, gradient: 'from-emerald-500 to-teal-500' },
  { name: 'Computer Networks', code: 'CS410', present: 15, absent: 7, total: 22, gradient: 'from-rose-500 to-pink-500' },
];

export default function StudentAttendance() {
  const overall = Math.round(subjects.reduce((acc, s) => acc + (s.present / s.total), 0) / subjects.length * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-6 text-white shadow-xl">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:'radial-gradient(circle at 80% 20%, white 0%, transparent 60%)'}} />
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-black">Attendance Tracker</h1>
            <p className="text-white/60 text-sm mt-1">Your attendance across all enrolled subjects</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/10 rounded-xl px-4 py-2.5 text-center backdrop-blur-sm">
              <p className="text-3xl font-black">{overall}%</p>
              <p className="text-white/60 text-xs">Overall</p>
            </div>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Classes Attended', value: subjects.reduce((a, s) => a + s.present, 0), icon: CheckSquare, color: 'bg-emerald-500/10 text-emerald-500' },
          { label: 'Classes Missed', value: subjects.reduce((a, s) => a + s.absent, 0), icon: AlertTriangle, color: 'bg-rose-500/10 text-rose-500' },
          { label: 'Total Classes', value: subjects.reduce((a, s) => a + s.total, 0), icon: TrendingUp, color: 'bg-indigo-500/10 text-indigo-500' },
        ].map((c) => (
          <div key={c.label} className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-white/[0.06] shadow-card text-center">
            <div className={`w-10 h-10 rounded-xl ${c.color} flex items-center justify-center mx-auto mb-2`}>
              <c.icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-black text-slate-800 dark:text-white">{c.value}</p>
            <p className="text-xs text-slate-500 dark:text-white/40 font-medium mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Subject-wise */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <Award className="h-4 w-4 text-emerald-500" />
          </div>
          <h2 className="font-bold text-slate-800 dark:text-white">Subject-wise Attendance</h2>
        </div>
        <div className="p-5 space-y-5">
          {subjects.map((s) => {
            const pct = Math.round((s.present / s.total) * 100);
            const statusColor = pct >= 85 ? 'text-emerald-500' : pct >= 75 ? 'text-amber-500' : 'text-rose-500';
            const statusBg = pct >= 85 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : pct >= 75 ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400';
            const statusLabel = pct >= 85 ? 'Excellent' : pct >= 75 ? 'Good' : 'Low';

            return (
              <div key={s.code} className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.04]">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white text-sm">{s.name}</p>
                    <p className="text-xs text-slate-400 dark:text-white/40">{s.code} • {s.present}/{s.total} classes attended</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${statusBg}`}>{statusLabel}</span>
                    <span className={`text-xl font-black ${statusColor}`}>{pct}%</span>
                  </div>
                </div>
                <div className="h-2.5 bg-slate-200 dark:bg-white/[0.06] rounded-full overflow-hidden">
                  <div className={`h-2.5 rounded-full bg-gradient-to-r ${s.gradient} transition-all duration-700`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
