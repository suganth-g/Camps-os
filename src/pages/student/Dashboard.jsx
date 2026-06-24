import { useAuth } from '../../contexts/AuthContext';
import { Calendar, CheckSquare, BookOpen, Bell, TrendingUp, Clock, Star, Zap } from 'lucide-react';

const stats = [
  { name: 'Attendance Rate', value: '85%', change: '+3%', icon: CheckSquare, gradient: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500/10', textColor: 'text-emerald-600 dark:text-emerald-400', iconColor: 'text-emerald-500' },
  { name: 'Assignments Due', value: '3', change: '2 urgent', icon: BookOpen, gradient: 'from-amber-500 to-orange-500', bg: 'bg-amber-500/10', textColor: 'text-amber-600 dark:text-amber-400', iconColor: 'text-amber-500' },
  { name: 'Announcements', value: '5', change: '2 unread', icon: Bell, gradient: 'from-rose-500 to-pink-500', bg: 'bg-rose-500/10', textColor: 'text-rose-600 dark:text-rose-400', iconColor: 'text-rose-500' },
];

const timetable = [
  { time: '09:00 AM', subject: 'Data Structures', room: 'Room 302', type: 'Lecture', color: 'bg-indigo-500', light: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/20' },
  { time: '11:00 AM', subject: 'Database Systems', room: 'Lab 1', type: 'Lab', color: 'bg-cyan-500', light: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/20' },
  { time: '02:00 PM', subject: 'Software Engineering', room: 'Room 405', type: 'Lecture', color: 'bg-violet-500', light: 'bg-violet-50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/20' },
];

const announcements = [
  { title: 'Mid-term Examination Schedule', body: 'The schedule for upcoming mid-term exams has been published. Please check the portal.', time: '2 hours ago', dot: 'bg-indigo-500', badge: 'New' },
  { title: 'Campus Maintenance Notice', body: 'The main library will be closed for maintenance this Sunday.', time: 'Yesterday', dot: 'bg-slate-400', badge: null },
];

export default function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 p-6 text-white shadow-xl">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:'radial-gradient(circle at 20% 50%, white 0%, transparent 60%), radial-gradient(circle at 80% 20%, white 0%, transparent 60%)'}} />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <p className="text-white/70 text-sm font-medium mb-1 flex items-center gap-1.5">
              <Star className="h-4 w-4 text-amber-300" />
              Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}
            </p>
            <h1 className="text-2xl font-black">{user?.name || 'Alex Johnson'} 👋</h1>
            <p className="text-white/60 text-sm mt-1">You have 3 assignments due this week. Keep it up!</p>
          </div>
          <div className="hidden sm:flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-1.5 text-sm font-medium backdrop-blur-sm">
              <TrendingUp className="h-4 w-4 text-emerald-300" />
              GPA: 3.7
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-1.5 text-sm font-medium backdrop-blur-sm">
              <Zap className="h-4 w-4 text-amber-300" />
              Semester 5
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <div key={item.name} className={`relative overflow-hidden bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-white/[0.06] shadow-card card-glow transition-all duration-300`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-white/40 uppercase tracking-wider">{item.name}</p>
                <p className="text-3xl font-black text-slate-800 dark:text-white mt-1">{item.value}</p>
                <p className={`text-xs font-semibold mt-1 ${item.textColor}`}>{item.change}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                <item.icon className={`h-5 w-5 ${item.iconColor}`} />
              </div>
            </div>
            <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.gradient}`} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timetable */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
            <h2 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <Calendar className="h-4 w-4 text-indigo-500" />
              </div>
              Today's Classes
            </h2>
            <button className="text-xs font-semibold text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">View all →</button>
          </div>
          <div className="p-5 space-y-3">
            {timetable.map((cls, idx) => (
              <div key={idx} className={`flex items-center gap-3 p-3 rounded-xl border ${cls.light} transition-all`}>
                <div className={`w-1 h-10 rounded-full ${cls.color} flex-shrink-0`} />
                <div className="flex items-center gap-1.5 min-w-[80px]">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-500 dark:text-white/40">{cls.time}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">{cls.subject}</p>
                  <p className="text-xs text-slate-400 dark:text-white/40">{cls.room}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg text-white ${cls.color}`}>{cls.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
            <h2 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
                <Bell className="h-4 w-4 text-rose-500" />
              </div>
              Announcements
            </h2>
          </div>
          <div className="p-5 space-y-4">
            {announcements.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center gap-1.5 flex-shrink-0 pt-1">
                  <span className={`w-2.5 h-2.5 rounded-full ${a.dot} flex-shrink-0`} />
                  {i < announcements.length - 1 && <div className="w-px flex-1 bg-slate-100 dark:bg-white/[0.04]" />}
                </div>
                <div className="pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-slate-800 dark:text-white">{a.title}</p>
                    {a.badge && <span className="text-[10px] font-bold px-1.5 py-0.5 bg-indigo-500 text-white rounded-md">{a.badge}</span>}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-white/40 leading-relaxed">{a.body}</p>
                  <p className="text-[10px] text-slate-400 dark:text-white/25 mt-1.5 font-medium">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Attendance Progress */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card p-5">
        <h2 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <CheckSquare className="h-4 w-4 text-emerald-500" />
          </div>
          Attendance Overview
        </h2>
        <div className="space-y-3">
          {[
            { subject: 'Data Structures', pct: 92, color: 'from-indigo-500 to-cyan-500' },
            { subject: 'Database Systems', pct: 85, color: 'from-violet-500 to-purple-500' },
            { subject: 'Software Engineering', pct: 78, color: 'from-amber-500 to-orange-500' },
          ].map((s) => (
            <div key={s.subject} className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-700 dark:text-white/70 w-44 truncate">{s.subject}</span>
              <div className="flex-1 bg-slate-100 dark:bg-white/[0.05] rounded-full h-2">
                <div className={`h-2 rounded-full bg-gradient-to-r ${s.color} transition-all duration-1000`} style={{ width: `${s.pct}%` }} />
              </div>
              <span className={`text-sm font-bold w-10 text-right ${s.pct >= 85 ? 'text-emerald-500' : s.pct >= 75 ? 'text-amber-500' : 'text-rose-500'}`}>{s.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
