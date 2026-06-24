import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Home, 
  BookOpen, 
  Calendar, 
  CheckSquare, 
  Bell, 
  Users, 
  Layers, 
  Settings, 
  X,
  GraduationCap,
  LogOut,
  ChevronRight,
  UserCheck
} from 'lucide-react';

const menuItems = {
  student: [
    { name: 'Dashboard', icon: Home, path: '/student/dashboard', color: 'text-cyan-400' },
    { name: 'Timetable', icon: Calendar, path: '/student/timetable', color: 'text-violet-400' },
    { name: 'Attendance', icon: CheckSquare, path: '/student/attendance', color: 'text-emerald-400' },
    { name: 'Assignments', icon: BookOpen, path: '/student/assignments', color: 'text-amber-400' },
    { name: 'Announcements', icon: Bell, path: '/student/announcements', color: 'text-rose-400' },
  ],
  faculty: [
    { name: 'Dashboard', icon: Home, path: '/faculty/dashboard', color: 'text-cyan-400' },
    { name: 'Mark Attendance', icon: CheckSquare, path: '/faculty/attendance', color: 'text-emerald-400' },
    { name: 'Materials', icon: Layers, path: '/faculty/materials', color: 'text-violet-400' },
    { name: 'Assignments', icon: BookOpen, path: '/faculty/assignments', color: 'text-amber-400' },
    { name: 'Announcements', icon: Bell, path: '/faculty/announcements', color: 'text-rose-400' },
  ],
  admin: [
    { name: 'Dashboard', icon: Home, path: '/admin/dashboard', color: 'text-cyan-400' },
    { name: 'User Approvals', icon: UserCheck, path: '/admin/approvals', color: 'text-amber-400' },
    { name: 'Manage Students', icon: Users, path: '/admin/students', color: 'text-blue-400' },
    { name: 'Manage Faculty', icon: Users, path: '/admin/faculty', color: 'text-violet-400' },
    { name: 'Manage Courses', icon: BookOpen, path: '/admin/courses', color: 'text-amber-400' },
    { name: 'Manage Departments', icon: Layers, path: '/admin/departments', color: 'text-emerald-400' },
    { name: 'Announcements', icon: Bell, path: '/admin/announcements', color: 'text-rose-400' },
    { name: 'Settings', icon: Settings, path: '/admin/settings', color: 'text-slate-400' },
  ]
};

const roleGradients = {
  student: 'from-cyan-500 to-blue-600',
  faculty: 'from-violet-500 to-purple-600',
  admin: 'from-rose-500 to-pink-600',
};

const roleBadges = {
  student: 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/30',
  faculty: 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/30',
  admin: 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/30',
};

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const items = menuItems[user.role] || [];
  const gradient = roleGradients[user.role];
  const badge = roleBadges[user.role];

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 sidebar-dark flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto border-r border-white/[0.06] ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>

        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-white/[0.06] flex-shrink-0">
          <Link to={`/${user.role}/dashboard`} className="flex items-center gap-2.5 group" onClick={() => setSidebarOpen(false)}>
            <div className={`relative w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${gradient} shadow-lg`}>
              <GraduationCap className="h-5 w-5 text-white" />
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 blur-md transition-opacity`} />
            </div>
            <span className="text-lg font-black text-white tracking-tight">Campus<span className="gradient-text">OS</span></span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/40 hover:text-white/70 transition-colors p-1">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User Profile Mini */}
        <div className="px-4 py-4 border-b border-white/[0.06] flex-shrink-0">
          <Link to={`/${user.role}/profile`} onClick={() => setSidebarOpen(false)} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all group">
            <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-xl object-cover ring-2 ring-indigo-500/40" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${badge}`}>{user.role}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-white/20 group-hover:text-white/40 transition-colors" />
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-bold text-white/25 uppercase tracking-widest px-3 pb-2 pt-1">Navigation</p>
          {items.map((item) => {
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative overflow-hidden ${
                  isActive
                    ? 'bg-white/10 text-white shadow-sm'
                    : 'text-white/50 hover:bg-white/5 hover:text-white/80'
                }`}
              >
                {isActive && (
                  <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r bg-gradient-to-b ${gradient}`} />
                )}
                <item.icon className={`h-4.5 w-4.5 flex-shrink-0 transition-colors ${isActive ? item.color : 'text-white/30 group-hover:text-white/50'}`} />
                <span>{item.name}</span>
                {isActive && <ChevronRight className="ml-auto h-3.5 w-3.5 text-white/30" />}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-white/[0.06] flex-shrink-0">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:bg-rose-500/10 hover:text-rose-400 transition-all group"
          >
            <LogOut className="h-4.5 w-4.5 flex-shrink-0 group-hover:rotate-[-10deg] transition-transform" />
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
}
