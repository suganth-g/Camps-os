import { Bell, Plus, Edit2, Trash2 } from 'lucide-react';

const announcements = [
  { id: 1, title: 'CS401 Extra Class', date: 'Oct 02, 2026', content: 'We will have an extra class on Friday at 4 PM to cover the missed topics on dynamic programming.' },
  { id: 2, title: 'Assignment 2 Deadline Extended', date: 'Sep 28, 2026', content: 'The deadline for Assignment 2 has been extended by two days.' },
];

export default function FacultyAnnouncements() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
          <Bell className="h-6 w-6 mr-2 text-brand-500" />
          My Announcements
        </h1>
        <button className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-colors text-sm font-medium">
          <Plus className="h-4 w-4 mr-2" />
          Post Announcement
        </button>
      </div>

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col sm:flex-row sm:items-start justify-between">
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{announcement.title}</h2>
                <span className="text-sm text-slate-500 dark:text-slate-400 mt-1 sm:mt-0">{announcement.date}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                {announcement.content}
              </p>
            </div>
            <div className="flex items-center space-x-2 mt-4 sm:mt-0 sm:ml-6">
              <button className="p-2 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                <Edit2 className="h-4 w-4" />
              </button>
              <button className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
