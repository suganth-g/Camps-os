import { Layers, Plus, Search, MoreVertical, Users, BookOpen } from 'lucide-react';

const departments = [
  { id: 1, name: 'Computer Science', code: 'CS', head: 'Prof. Alan Turing', faculty: 18, students: 420, courses: 24 },
  { id: 2, name: 'Electrical Engineering', code: 'EE', head: 'Dr. Nikola Tesla', faculty: 15, students: 380, courses: 20 },
  { id: 3, name: 'Mechanical Engineering', code: 'ME', head: 'Prof. James Watt', faculty: 12, students: 310, courses: 18 },
  { id: 4, name: 'Mathematics', code: 'MA', head: 'Dr. John Nash', faculty: 10, students: 260, courses: 14 },
  { id: 5, name: 'Physics', code: 'PH', head: 'Dr. Richard Feynman', faculty: 9, students: 180, courses: 12 },
  { id: 6, name: 'Civil Engineering', code: 'CE', head: 'Prof. Isambard Brunel', faculty: 11, students: 290, courses: 16 },
];

export default function Departments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
          <Layers className="h-6 w-6 mr-2 text-brand-500" />
          Manage Departments
        </h1>
        <button className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-colors text-sm font-medium">
          <Plus className="h-4 w-4 mr-2" />
          Add Department
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <div key={dept.id} className="bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold bg-brand-100 text-brand-800 dark:bg-brand-900/30 dark:text-brand-300 tracking-wider">
                    {dept.code}
                  </span>
                </div>
                <button className="text-slate-400 hover:text-brand-600 dark:hover:text-brand-400">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">{dept.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Head: {dept.head}</p>
              
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Users className="h-4 w-4 text-indigo-500" />
                  </div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{dept.faculty}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Faculty</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Users className="h-4 w-4 text-emerald-500" />
                  </div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{dept.students}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Students</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <BookOpen className="h-4 w-4 text-amber-500" />
                  </div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{dept.courses}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Courses</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
