import { Users, Plus, Search, MoreVertical, Mail, BookOpen, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

const students = [
  { id: 'STU001', name: 'Alex Johnson', email: 'alex.j@campusos.edu', major: 'Computer Science', year: 'Junior', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=6366f1&color=fff' },
  { id: 'STU002', name: 'Maria Garcia', email: 'm.garcia@campusos.edu', major: 'Electrical Eng.', year: 'Sophomore', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Maria+Garcia&background=06b6d4&color=fff' },
  { id: 'STU003', name: 'James Wilson', email: 'j.wilson@campusos.edu', major: 'Mathematics', year: 'Senior', status: 'Inactive', avatar: 'https://ui-avatars.com/api/?name=James+Wilson&background=f43f5e&color=fff' },
  { id: 'STU004', name: 'Priya Sharma', email: 'p.sharma@campusos.edu', major: 'Computer Science', year: 'Freshman', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=10b981&color=fff' },
  { id: 'STU005', name: 'David Chen', email: 'd.chen@campusos.edu', major: 'Business Admin', year: 'Senior', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=David+Chen&background=f59e0b&color=fff' },
  { id: 'STU006', name: 'Sarah Lee', email: 's.lee@campusos.edu', major: 'Computer Science', year: 'Junior', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Sarah+Lee&background=8b5cf6&color=fff' },
];

const yearColors = { Freshman: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400', Sophomore: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400', Junior: 'bg-violet-500/10 text-violet-600 dark:text-violet-400', Senior: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' };

export default function AdminStudents() {
  const [search, setSearch] = useState('');
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.major.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 dark:text-white">Manage Students</h1>
          <p className="text-sm text-slate-500 dark:text-white/40 mt-0.5">{students.length} students enrolled</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-sm font-bold rounded-xl hover:opacity-90 hover:shadow-glow transition-all btn-press">
          <Plus className="h-4 w-4" />
          Add Student
        </button>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: students.length, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
          { label: 'Active', value: students.filter(s => s.status === 'Active').length, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Inactive', value: students.filter(s => s.status === 'Inactive').length, color: 'text-rose-500', bg: 'bg-rose-500/10' },
          { label: 'CS Major', value: students.filter(s => s.major === 'Computer Science').length, color: 'text-violet-500', bg: 'bg-violet-500/10' },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-4 text-center`}>
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs font-semibold text-slate-500 dark:text-white/40 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Users className="h-4 w-4 text-indigo-500" />
            </div>
            <h2 className="font-bold text-slate-800 dark:text-white">Student Directory</h2>
          </div>
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] rounded-xl text-sm text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-white/25 focus:border-indigo-400 transition-all"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-white/[0.02]">
                <th className="text-left text-xs font-bold text-slate-400 dark:text-white/30 uppercase tracking-wider px-5 py-3">Student</th>
                <th className="text-left text-xs font-bold text-slate-400 dark:text-white/30 uppercase tracking-wider px-3 py-3 hidden md:table-cell">ID</th>
                <th className="text-left text-xs font-bold text-slate-400 dark:text-white/30 uppercase tracking-wider px-3 py-3 hidden lg:table-cell">Major</th>
                <th className="text-left text-xs font-bold text-slate-400 dark:text-white/30 uppercase tracking-wider px-3 py-3 hidden sm:table-cell">Year</th>
                <th className="text-left text-xs font-bold text-slate-400 dark:text-white/30 uppercase tracking-wider px-3 py-3">Status</th>
                <th className="px-3 py-3 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-white/[0.03]">
              {filtered.map((s) => (
                <tr key={s.id} className="table-row-hover group transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-xl object-cover flex-shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white">{s.name}</p>
                        <p className="text-xs text-slate-400 dark:text-white/30 flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {s.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 hidden md:table-cell">
                    <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2 py-1 rounded-lg">{s.id}</span>
                  </td>
                  <td className="px-3 py-3.5 hidden lg:table-cell">
                    <span className="text-sm text-slate-600 dark:text-white/60 flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                      {s.major}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 hidden sm:table-cell">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${yearColors[s.year]}`}>{s.year}</span>
                  </td>
                  <td className="px-3 py-3.5">
                    <span className={`flex items-center gap-1.5 text-xs font-bold w-fit px-2.5 py-1 rounded-lg ${s.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'}`}>
                      {s.status === 'Active' ? <CheckCircle className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {s.status}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-white/5 transition-all opacity-0 group-hover:opacity-100">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400 dark:text-white/30">
              <Users className="h-8 w-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm font-medium">No students found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
