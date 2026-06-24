import { BookOpen, Plus, FileEdit } from 'lucide-react';

const assignments = [
  { id: 1, title: 'Binary Trees Implementation', course: 'CS401', dueDate: 'Oct 15, 2026', submissions: 32, total: 45 },
  { id: 2, title: 'Graph Algorithms Quiz', course: 'CS401', dueDate: 'Oct 05, 2026', submissions: 45, total: 45 },
];

export default function FacultyAssignments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
          <BookOpen className="h-6 w-6 mr-2 text-brand-500" />
          Manage Assignments
        </h1>
        <button className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-colors text-sm font-medium">
          <Plus className="h-4 w-4 mr-2" />
          Create Assignment
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {assignments.map((assignment) => (
            <li key={assignment.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white">{assignment.title}</h3>
                  <div className="mt-1 flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                    <span>{assignment.course}</span>
                    <span>•</span>
                    <span className="text-amber-600 dark:text-amber-400 font-medium">Due: {assignment.dueDate}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                    Submissions: {assignment.submissions}/{assignment.total}
                  </div>
                  <button className="flex items-center text-sm font-medium text-brand-600 hover:text-brand-500 dark:text-brand-400 transition-colors">
                    <FileEdit className="h-4 w-4 mr-1" />
                    Grade Submissions
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
