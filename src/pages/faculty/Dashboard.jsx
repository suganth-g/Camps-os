import { useAuth } from '../../contexts/AuthContext';
import { Users, BookOpen, CheckSquare, ClipboardList, TrendingUp, Zap, Star, Clock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const stats = [
  { name: 'Total Students', value: '124', sub: 'Across 3 courses', icon: Users, gradient: 'from-indigo-500 to-violet-500', bg: 'bg-indigo-500/10', iconColor: 'text-indigo-500' },
  { name: 'Assignments Pending', value: '12', sub: 'Need grading', icon: ClipboardList, gradient: 'from-rose-500 to-pink-500', bg: 'bg-rose-500/10', iconColor: 'text-rose-500' },
  { name: 'Classes Today', value: '4', sub: '2 remaining', icon: BookOpen, gradient: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500/10', iconColor: 'text-emerald-500' },
];

const classes = [
  { time: '10:00 AM', subject: 'Advanced Algorithms', code: 'CS401', students: 45, room: 'Room 302', status: 'completed', color: 'from-indigo-500 to-violet-500' },
  { time: '01:00 PM', subject: 'Machine Learning', code: 'CS405', students: 38, room: 'Lab 2', status: 'next', color: 'from-cyan-500 to-blue-500' },
  { time: '03:00 PM', subject: 'Database Systems', code: 'CS301', students: 52, room: 'Room 204', status: 'upcoming', color: 'from-amber-500 to-orange-500' },
];

const quickActions = [
  { label: 'Upload Material', icon: BookOpen, path: '/faculty/materials', color: 'from-violet-500 to-purple-500' },
  { label: 'Create Assignment', icon: ClipboardList, path: '/faculty/assignments', color: 'from-amber-500 to-orange-500' },
  { label: 'Mark Attendance', icon: CheckSquare, path: '/faculty/attendance', color: 'from-emerald-500 to-teal-500' },
  { label: 'Announcements', icon: Zap, path: '/faculty/announcements', color: 'from-rose-500 to-pink-500' },
];

const statusStyles = {
  completed: { label: 'Done', className: 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  next: { label: 'Next Up', className: 'bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20' },
  upcoming: { label: 'Upcoming', className: 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-white/50' },
};

export default function FacultyDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 p-6 text-white shadow-xl">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)'}} />
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-white/70 text-sm font-medium mb-1 flex items-center gap-1.5">
              <Star className="h-4 w-4 text-amber-300" />
              Faculty Portal
            </p>
            <h1 className="text-2xl font-black">{user?.name || 'Dr. Sarah Smith'}</h1>
            <p className="text-white/60 text-sm mt-1">Computer Science Department • Professor</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/10 rounded-xl px-4 py-2 text-center backdrop-blur-sm">
              <p className="text-xl font-black">4.8</p>
              <p className="text-white/60 text-xs">Rating</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2 text-center backdrop-blur-sm">
              <p className="text-xl font-black">6</p>
              <p className="text-white/60 text-xs">Courses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.name} className="relative overflow-hidden bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-white/[0.06] shadow-card card-glow transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-white/40 uppercase tracking-wider">{s.name}</p>
                <p className="text-3xl font-black text-slate-800 dark:text-white mt-1">{s.value}</p>
                <p className="text-xs text-slate-400 dark:text-white/30 mt-1">{s.sub}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center`}>
                <s.icon className={`h-5 w-5 ${s.iconColor}`} />
              </div>
            </div>
            <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${s.gradient}`} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Classes */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-white/[0.06]">
            <h2 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <Clock className="h-4 w-4 text-indigo-500" />
              </div>
              Today's Schedule
            </h2>
          </div>
          <div className="p-5 space-y-3">
            {classes.map((cls, i) => {
              const st = statusStyles[cls.status];
              return (
                <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.04] hover:border-indigo-200 dark:hover:border-indigo-500/20 transition-all">
                  <div className={`w-1.5 h-12 rounded-full bg-gradient-to-b ${cls.color} flex-shrink-0`} />
                  <div className="min-w-[70px]">
                    <p className="text-xs font-bold text-slate-500 dark:text-white/40">{cls.time}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800 dark:text-white">{cls.subject}</p>
                    <p className="text-xs text-slate-400 dark:text-white/40">{cls.code} • {cls.students} students • {cls.room}</p>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${st.className}`}>{st.label}</span>
                  {cls.status === 'next' && (
                    <button onClick={() => navigate('/faculty/attendance')} className="text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-500 px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity flex-shrink-0">
                      Mark
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-white/[0.06]">
            <h2 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Zap className="h-4 w-4 text-amber-500" />
              </div>
              Quick Actions
            </h2>
          </div>
          <div className="p-5 grid grid-cols-2 gap-3">
            {quickActions.map((a) => (
              <button
                key={a.label}
                onClick={() => navigate(a.path)}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.04] hover:border-indigo-300 dark:hover:border-indigo-500/30 hover:bg-indigo-50 dark:hover:bg-indigo-500/5 transition-all group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-sm`}>
                  <a.icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-white/60 text-center leading-tight">{a.label}</span>
              </button>
            ))}
          </div>
          <div className="px-5 pb-5">
            <div className="p-3 rounded-xl bg-gradient-to-r from-violet-500/10 to-indigo-500/10 border border-violet-500/10">
              <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs font-bold">This Week</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-white/40 mt-1">3 assignments submitted, 12 pending review.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
