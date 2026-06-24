import { Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';

const schedule = [
  { day: 'Monday', classes: [
    { time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Room 302', professor: 'Dr. Sarah Smith' },
    { time: '11:00 AM - 12:30 PM', subject: 'Database Systems', room: 'Lab 1', professor: 'Prof. Alan Turing' }
  ]},
  { day: 'Tuesday', classes: [
    { time: '10:00 AM - 11:30 AM', subject: 'Linear Algebra', room: 'Room 105', professor: 'Dr. John Nash' },
    { time: '02:00 PM - 03:30 PM', subject: 'Software Engineering', room: 'Room 405', professor: 'Dr. Ada Lovelace' }
  ]},
  { day: 'Wednesday', classes: [
    { time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Room 302', professor: 'Dr. Sarah Smith' },
    { time: '11:00 AM - 12:30 PM', subject: 'Operating Systems', room: 'Lab 2', professor: 'Prof. Linus Torvalds' }
  ]},
  { day: 'Thursday', classes: [
    { time: '10:00 AM - 11:30 AM', subject: 'Linear Algebra', room: 'Room 105', professor: 'Dr. John Nash' },
    { time: '02:00 PM - 03:30 PM', subject: 'Software Engineering', room: 'Room 405', professor: 'Dr. Ada Lovelace' }
  ]},
  { day: 'Friday', classes: [
    { time: '09:00 AM - 11:00 AM', subject: 'Database Systems Lab', room: 'Lab 1', professor: 'Prof. Alan Turing' },
    { time: '02:00 PM - 04:00 PM', subject: 'Operating Systems Lab', room: 'Lab 2', professor: 'Prof. Linus Torvalds' }
  ]}
];

export default function Timetable() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
          <CalendarIcon className="h-6 w-6 mr-2 text-brand-500" />
          Weekly Timetable
        </h1>
        <button className="px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-colors text-sm font-medium">
          Download PDF
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {schedule.map((daySchedule, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{daySchedule.day}</h2>
            </div>
            <ul className="divide-y divide-slate-200 dark:divide-slate-700">
              {daySchedule.classes.map((cls, cIdx) => (
                <li key={cIdx} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <h3 className="text-md font-medium text-slate-900 dark:text-white mb-2">{cls.subject}</h3>
                  <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {cls.time}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {cls.room}
                    </div>
                    <div className="flex items-center text-xs mt-3 text-slate-400 dark:text-slate-500">
                      By {cls.professor}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
