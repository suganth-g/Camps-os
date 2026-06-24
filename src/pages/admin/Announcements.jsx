import { Bell, Plus, Edit2, Trash2, Globe, Users } from 'lucide-react';

const announcements = [
  { id: 1, title: 'Campus-wide Network Upgrade', date: 'Oct 03, 2026', audience: 'All', content: 'The campus network infrastructure will be upgraded this weekend. Expect brief outages on Saturday between 2 AM and 6 AM.' },
  { id: 2, title: 'New Semester Registration Open', date: 'Oct 01, 2026', audience: 'Students', content: 'Registration for the Spring 2027 semester is now open. Please complete your course selection by November 15th.' },
  { id: 3, title: 'Faculty Workshop: AI in Education', date: 'Sep 28, 2026', audience: 'Faculty', content: 'A mandatory workshop on integrating AI tools into the classroom will be held on October 20th in the Main Auditorium.' },
];

export default function AdminAnnouncements() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
          <Bell className="h-6 w-6 mr-2 text-brand-500" />
          Announcement Management
        </h1>
        <button className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-colors text-sm font-medium">
          <Plus className="h-4 w-4 mr-2" />
          Broadcast Announcement
        </button>
      </div>

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{announcement.title}</h2>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    announcement.audience === 'All'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                      : announcement.audience === 'Students'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                  }`}>
                    {announcement.audience === 'All' ? <Globe className="h-3 w-3 mr-1" /> : <Users className="h-3 w-3 mr-1" />}
                    {announcement.audience}
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{announcement.date}</p>
                <p className="text-slate-600 dark:text-slate-300">{announcement.content}</p>
              </div>
              <div className="flex items-center space-x-2 mt-4 sm:mt-0 sm:ml-6 flex-shrink-0">
                <button className="p-2 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
