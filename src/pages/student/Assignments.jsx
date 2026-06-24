import { BookOpen, Clock, CheckCircle } from 'lucide-react';

const assignments = [
  { id: 1, title: 'Binary Trees Implementation', subject: 'Data Structures', dueDate: 'Oct 15, 2026', status: 'pending' },
  { id: 2, title: 'SQL Queries Practice', subject: 'Database Systems', dueDate: 'Oct 18, 2026', status: 'pending' },
  { id: 3, title: 'Agile Methodologies Essay', subject: 'Software Engineering', dueDate: 'Oct 10, 2026', status: 'submitted', grade: 'A' },
  { id: 4, title: 'Matrix Transformations', subject: 'Linear Algebra', dueDate: 'Oct 05, 2026', status: 'submitted', grade: 'B+' },
];

export default function Assignments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
          <BookOpen className="h-6 w-6 mr-2 text-brand-500" />
          My Assignments
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
            <Clock className="h-5 w-5 mr-2 text-amber-500" />
            Pending
          </h2>
          {assignments.filter(a => a.status === 'pending').map(assignment => (
            <div key={assignment.id} className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 p-5 hover:shadow-md transition-shadow">
              <h3 className="text-md font-medium text-slate-900 dark:text-white">{assignment.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{assignment.subject}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-md">
                  Due: {assignment.dueDate}
                </span>
                <button className="text-sm font-medium text-brand-600 hover:text-brand-500 dark:text-brand-400">
                  Submit
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
            <CheckCircle className="h-5 w-5 mr-2 text-emerald-500" />
            Completed
          </h2>
          {assignments.filter(a => a.status === 'submitted').map(assignment => (
            <div key={assignment.id} className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 p-5 opacity-75">
              <h3 className="text-md font-medium text-slate-900 dark:text-white">{assignment.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{assignment.subject}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Submitted: {assignment.dueDate}
                </span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  Grade: {assignment.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
