import { Users, BookOpen, Layers, Activity, TrendingUp, ArrowUpRight, GraduationCap, Globe } from 'lucide-react';

const stats = [
  { name: 'Total Students', value: '2,451', change: '+5.2%', icon: Users, gradient: 'from-indigo-500 to-violet-500', bg: 'bg-indigo-500/10', iconColor: 'text-indigo-500' },
  { name: 'Total Faculty', value: '142', change: '+2.1%', icon: GraduationCap, gradient: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500/10', iconColor: 'text-emerald-500' },
  { name: 'Active Courses', value: '86', change: '+8 new', icon: BookOpen, gradient: 'from-amber-500 to-orange-500', bg: 'bg-amber-500/10', iconColor: 'text-amber-500' },
  { name: 'Departments', value: '12', change: 'Stable', icon: Layers, gradient: 'from-violet-500 to-purple-500', bg: 'bg-violet-500/10', iconColor: 'text-violet-500' },
];

const recentActivity = [
  { action: 'New student enrolled', subject: 'Alex Johnson in CS401', time: '2m ago', icon: Users, color: 'text-indigo-500 bg-indigo-500/10' },
  { action: 'Course created', subject: 'Advanced Machine Learning', time: '1h ago', icon: BookOpen, color: 'text-amber-500 bg-amber-500/10' },
  { action: 'Faculty added', subject: 'Dr. Emily Chen – CS Dept.', time: '3h ago', icon: GraduationCap, color: 'text-emerald-500 bg-emerald-500/10' },
  { action: 'Announcement posted', subject: 'Campus-wide Network Upgrade', time: '5h ago', icon: Globe, color: 'text-violet-500 bg-violet-500/10' },
];

const deptData = [
  { name: 'Computer Science', students: 420, faculty: 18, pct: 84 },
  { name: 'Electrical Engineering', students: 380, faculty: 15, pct: 76 },
  { name: 'Business Admin', students: 310, faculty: 12, pct: 62 },
  { name: 'Mathematics', students: 220, faculty: 10, pct: 44 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-600 via-violet-600 to-indigo-600 p-6 text-white shadow-xl">
        <div className="absolute inset-0 opacity-[0.08]" style={{backgroundImage:'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)', backgroundSize:'20px 20px'}} />
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-white/70 text-sm font-medium mb-1">Welcome, Admin</p>
            <h1 className="text-2xl font-black">System Dashboard 🎓</h1>
            <p className="text-white/60 text-sm mt-1">Monitor and manage your entire campus from one place.</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/10 rounded-xl px-4 py-2.5 text-center backdrop-blur-sm">
              <p className="text-xl font-black">98%</p>
              <p className="text-white/60 text-xs">Uptime</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2.5 text-center backdrop-blur-sm">
              <p className="text-xl font-black">12</p>
              <p className="text-white/60 text-xs">Depts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.name} className="relative overflow-hidden bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-white/[0.06] shadow-card card-glow transition-all duration-300 group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-white/40 uppercase tracking-wider">{s.name}</p>
                <p className="text-3xl font-black text-slate-800 dark:text-white mt-1">{s.value}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                  <span className="text-xs font-semibold text-emerald-500">{s.change}</span>
                </div>
              </div>
              <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <s.icon className={`h-5 w-5 ${s.iconColor}`} />
              </div>
            </div>
            <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${s.gradient}`} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Capacity */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
            <h2 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                <Layers className="h-4 w-4 text-violet-500" />
              </div>
              Department Capacity
            </h2>
          </div>
          <div className="p-5 space-y-4">
            {deptData.map((d, i) => {
              const colors = ['from-indigo-500 to-violet-500', 'from-cyan-500 to-blue-500', 'from-amber-500 to-orange-500', 'from-emerald-500 to-teal-500'];
              return (
                <div key={d.name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-semibold text-slate-700 dark:text-white/80">{d.name}</span>
                    <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-white/40">
                      <span>{d.students} students</span>
                      <span>•</span>
                      <span>{d.faculty} faculty</span>
                      <span className="font-bold text-slate-600 dark:text-white/60">{d.pct}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-white/[0.05] rounded-full overflow-hidden">
                    <div className={`h-2 rounded-full bg-gradient-to-r ${colors[i]} transition-all duration-700`} style={{ width: `${d.pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
            <h2 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Activity className="h-4 w-4 text-emerald-500" />
              </div>
              Recent Activity
            </h2>
            <button className="text-xs font-semibold text-indigo-500 hover:text-indigo-600 transition-colors">View all →</button>
          </div>
          <div className="p-5 space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${a.color}`}>
                  <a.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-400 dark:text-white/40 uppercase tracking-wider">{a.action}</p>
                  <p className="text-sm font-semibold text-slate-700 dark:text-white/80 truncate">{a.subject}</p>
                </div>
                <span className="text-xs text-slate-400 dark:text-white/30 flex-shrink-0">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Avg. GPA', value: '3.4', color: 'text-indigo-500' },
          { label: 'Graduation Rate', value: '94%', color: 'text-emerald-500' },
          { label: 'Avg. Attendance', value: '87%', color: 'text-amber-500' },
          { label: 'Satisfaction', value: '4.6/5', color: 'text-violet-500' },
        ].map((m) => (
          <div key={m.label} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] p-4 text-center shadow-card">
            <p className={`text-2xl font-black ${m.color}`}>{m.value}</p>
            <p className="text-xs font-medium text-slate-500 dark:text-white/40 mt-1">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
