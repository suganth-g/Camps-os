import { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Search, LogOut, User as UserIcon, Moon, Sun, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

const roleColors = {
  student: 'from-cyan-500 to-blue-500',
  faculty: 'from-violet-500 to-purple-500',
  admin: 'from-rose-500 to-pink-500',
};

export default function Navbar({ setSidebarOpen }) {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  const gradient = roleColors[user?.role] || 'from-indigo-500 to-violet-500';

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-white/[0.06] transition-colors duration-200 flex-shrink-0">
      {/* Left: Hamburger + Search */}
      <div className="flex items-center gap-3 flex-1">
        <button
          className="lg:hidden p-2 -ml-1 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative max-w-xs w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-white/30" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] rounded-xl text-sm text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-white/25 focus:border-indigo-400 dark:focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Dark mode */}
        <button
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
          title={darkMode ? 'Light mode' : 'Dark mode'}
        >
          {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className="relative p-2.5 rounded-xl text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
          >
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 badge-pulse ring-2 ring-white dark:ring-slate-900" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl shadow-2xl border border-slate-100 dark:border-white/[0.08] bg-white dark:bg-slate-800 overflow-hidden z-50 animate-slide-up">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
                <h3 className="font-semibold text-sm text-slate-800 dark:text-white">Notifications</h3>
                <span className="text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full font-semibold">3 new</span>
              </div>
              <div className="divide-y divide-slate-50 dark:divide-white/[0.04] max-h-72 overflow-y-auto">
                {[
                  { title: 'Mid-term Exam Schedule Released', time: '2m ago', dot: 'bg-indigo-500' },
                  { title: 'Assignment due tomorrow!', time: '1h ago', dot: 'bg-amber-500' },
                  { title: 'New material uploaded in CS401', time: '3h ago', dot: 'bg-emerald-500' },
                ].map((n, i) => (
                  <div key={i} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer flex gap-3">
                    <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.dot}`} />
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-white">{n.title}</p>
                      <p className="text-xs text-slate-400 dark:text-white/40 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3">
                <button className="w-full text-center text-xs font-semibold text-indigo-500 hover:text-indigo-600 py-1.5">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200 dark:bg-white/[0.08]" />

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
          >
            <div className="relative">
              <img className="h-8 w-8 rounded-xl object-cover" src={user?.avatar} alt={user?.name} />
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-gradient-to-br ${gradient} ring-2 ring-white dark:ring-slate-900`} />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-slate-800 dark:text-white leading-tight">{user?.name}</p>
              <p className="text-xs text-slate-400 dark:text-white/40 capitalize leading-tight">{user?.role}</p>
            </div>
            <ChevronDown className={`h-4 w-4 text-slate-400 dark:text-white/30 hidden sm:block transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-2xl shadow-2xl border border-slate-100 dark:border-white/[0.08] bg-white dark:bg-slate-800 overflow-hidden z-50 animate-slide-up">
              {/* Profile header */}
              <div className={`px-4 py-3.5 bg-gradient-to-r ${gradient} relative`}>
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white to-transparent" />
                <p className="text-sm font-bold text-white">{user?.name}</p>
                <p className="text-xs text-white/70 truncate">{user?.email}</p>
              </div>
              {/* Menu items */}
              <div className="p-2">
                <button
                  onClick={() => { setProfileOpen(false); navigate(`/${user.role}/profile`); }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-white/70 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all group"
                >
                  <UserIcon className="h-4 w-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                  Your Profile
                </button>
                {user?.role === 'admin' && (
                  <button
                    onClick={() => { setProfileOpen(false); navigate('/admin/settings'); }}
                    className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-white/70 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all group"
                  >
                    <Settings className="h-4 w-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    Settings
                  </button>
                )}
                <div className="border-t border-slate-100 dark:border-white/[0.06] mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all group"
                  >
                    <LogOut className="h-4 w-4 group-hover:rotate-[-10deg] transition-transform" />
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
