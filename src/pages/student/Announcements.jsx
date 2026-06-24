import { Bell, Info, AlertTriangle } from 'lucide-react';

const announcements = [
  { id: 1, title: 'Mid-term Examination Schedule', date: 'Oct 02, 2026', type: 'info', content: 'The schedule for upcoming mid-term exams has been published. Please check the examination portal for your specific dates and seating arrangements.' },
  { id: 2, title: 'Library Maintenance', date: 'Oct 01, 2026', type: 'warning', content: 'The main library will be closed for maintenance this Sunday from 9 AM to 5 PM. Online resources will still be accessible.' },
  { id: 3, title: 'Campus Tech Fest 2026', date: 'Sep 28, 2026', type: 'info', content: 'Registrations are now open for the annual Campus Tech Fest. Exciting prizes to be won in coding, robotics, and design competitions!' },
  { id: 4, title: 'Fee Payment Deadline', date: 'Sep 25, 2026', type: 'warning', content: 'This is a gentle reminder that the deadline for the next semester fee payment is October 15th. Late fees will apply thereafter.' },
];

export default function Announcements() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
          <Bell className="h-6 w-6 mr-2 text-brand-500" />
          Announcements
        </h1>
      </div>

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col sm:flex-row sm:items-start">
            <div className={`flex-shrink-0 mt-1 mr-4 ${announcement.type === 'warning' ? 'text-amber-500' : 'text-brand-500'}`}>
              {announcement.type === 'warning' ? <AlertTriangle className="h-6 w-6" /> : <Info className="h-6 w-6" />}
            </div>
            <div className="flex-1 mt-3 sm:mt-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{announcement.title}</h2>
                <span className="text-sm text-slate-500 dark:text-slate-400 mt-1 sm:mt-0">{announcement.date}</span>
              </div>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                {announcement.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
