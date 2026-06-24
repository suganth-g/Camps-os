import { useState } from 'react';
import { Settings as SettingsIcon, Save, Moon, Bell, Shield, Globe, CheckCircle, Database, Wifi } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

function Toggle({ value, onChange, activeColor = 'bg-gradient-to-r from-indigo-500 to-violet-500' }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-all duration-300 focus:outline-none ${value ? activeColor : 'bg-slate-200 dark:bg-white/[0.08]'}`}
    >
      <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition-transform duration-300 ${value ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );
}

const sections = [
  {
    title: 'General',
    icon: Globe,
    iconColor: 'text-indigo-500',
    iconBg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Appearance',
    icon: Moon,
    iconColor: 'text-violet-500',
    iconBg: 'bg-violet-500/10',
  },
  {
    title: 'Notifications',
    icon: Bell,
    iconColor: 'text-amber-500',
    iconBg: 'bg-amber-500/10',
  },
  {
    title: 'Security',
    icon: Shield,
    iconColor: 'text-rose-500',
    iconBg: 'bg-rose-500/10',
  },
];

export default function Settings() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [siteName, setSiteName] = useState('CampusOS');
  const [adminEmail, setAdminEmail] = useState('admin@campusos.edu');
  const [academicYear, setAcademicYear] = useState('2026-2027');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 dark:text-white">System Settings</h1>
          <p className="text-sm text-slate-500 dark:text-white/40 mt-0.5">Configure your CampusOS platform</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all btn-press shadow-md ${saved ? 'bg-emerald-500 shadow-glow-emerald' : 'bg-gradient-to-r from-indigo-500 to-violet-500 hover:shadow-glow hover:scale-[1.02]'}`}
        >
          {saved ? <><CheckCircle className="h-4 w-4" />Saved!</> : <><Save className="h-4 w-4" />Save Changes</>}
        </button>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'System Status', value: 'Online', icon: Wifi, color: 'text-emerald-500 bg-emerald-500/10' },
          { label: 'Database', value: 'Healthy', icon: Database, color: 'text-indigo-500 bg-indigo-500/10' },
          { label: 'Maintenance', value: maintenanceMode ? 'Active' : 'Off', icon: Shield, color: maintenanceMode ? 'text-rose-500 bg-rose-500/10' : 'text-slate-400 bg-slate-100 dark:bg-white/[0.04]' },
        ].map((s) => (
          <div key={s.label} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] p-4 shadow-card flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
              <s.icon className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 dark:text-white/30 font-medium">{s.label}</p>
              <p className="text-sm font-bold text-slate-700 dark:text-white">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Globe className="h-4 w-4 text-indigo-500" />
            </div>
            <h2 className="font-bold text-slate-800 dark:text-white">General</h2>
          </div>
          <div className="p-5 space-y-4">
            {[
              { label: 'Platform Name', value: siteName, onChange: setSiteName, type: 'text' },
              { label: 'Admin Email', value: adminEmail, onChange: setAdminEmail, type: 'email' },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-xs font-semibold text-slate-500 dark:text-white/40 uppercase tracking-wider mb-1.5">{f.label}</label>
                <input
                  type={f.type}
                  value={f.value}
                  onChange={(e) => f.onChange(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] rounded-xl text-sm text-slate-800 dark:text-white focus:border-indigo-400 dark:focus:border-indigo-500 transition-all"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-white/40 uppercase tracking-wider mb-1.5">Academic Year</label>
              <select
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] rounded-xl text-sm text-slate-800 dark:text-white focus:border-indigo-400 transition-all"
              >
                <option>2026-2027</option>
                <option>2025-2026</option>
              </select>
            </div>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-4">
          {/* Appearance */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                <Moon className="h-4 w-4 text-violet-500" />
              </div>
              <h2 className="font-bold text-slate-800 dark:text-white">Appearance</h2>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">Dark Mode</p>
                  <p className="text-xs text-slate-400 dark:text-white/30 mt-0.5">Switch application theme</p>
                </div>
                <Toggle value={darkMode} onChange={toggleDarkMode} />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Bell className="h-4 w-4 text-amber-500" />
              </div>
              <h2 className="font-bold text-slate-800 dark:text-white">Notifications</h2>
            </div>
            <div className="p-5 space-y-4">
              {[
                { label: 'Email Notifications', desc: 'Send system alerts via email', value: emailNotifications, onChange: setEmailNotifications },
                { label: 'SMS Notifications', desc: 'Send urgent alerts via SMS', value: smsNotifications, onChange: setSmsNotifications },
              ].map((t) => (
                <div key={t.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">{t.label}</p>
                    <p className="text-xs text-slate-400 dark:text-white/30 mt-0.5">{t.desc}</p>
                  </div>
                  <Toggle value={t.value} onChange={t.onChange} activeColor="bg-gradient-to-r from-amber-500 to-orange-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-card overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-white/[0.06] flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-rose-500" />
              </div>
              <h2 className="font-bold text-slate-800 dark:text-white">Security</h2>
            </div>
            <div className="p-5 space-y-4">
              {[
                { label: 'Two-Factor Auth', desc: 'Require 2FA for all admins', value: twoFactor, onChange: setTwoFactor, color: 'bg-gradient-to-r from-indigo-500 to-violet-500' },
                { label: 'Maintenance Mode', desc: 'Restrict access to admins only', value: maintenanceMode, onChange: setMaintenanceMode, color: 'bg-gradient-to-r from-rose-500 to-pink-500' },
              ].map((t) => (
                <div key={t.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">{t.label}</p>
                    <p className="text-xs text-slate-400 dark:text-white/30 mt-0.5">{t.desc}</p>
                  </div>
                  <Toggle value={t.value} onChange={t.onChange} activeColor={t.color} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
