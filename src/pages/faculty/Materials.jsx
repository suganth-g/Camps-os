import { Layers, FileText, Download, Trash2, Upload } from 'lucide-react';

const materials = [
  { id: 1, name: 'Lecture 1: Introduction to Algorithms.pdf', size: '2.4 MB', date: 'Oct 01, 2026', course: 'CS401' },
  { id: 2, name: 'Syllabus_Fall_2026.docx', size: '1.1 MB', date: 'Sep 25, 2026', course: 'CS401' },
  { id: 3, name: 'Dataset_Classification.csv', size: '15.6 MB', date: 'Sep 28, 2026', course: 'CS405' },
];

export default function Materials() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <Layers className="h-6 w-6 mr-2 text-brand-500" />
          Course Materials
        </h1>
        <button className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-colors text-sm font-medium">
          <Upload className="h-4 w-4 mr-2" />
          Upload Material
        </button>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 p-6">
        <div className="flex border-b border-slate-200 mb-6">
          <button className="px-4 py-2 border-b-2 border-brand-500 text-brand-600 font-medium text-sm">
            CS401 - Adv. Algorithms
          </button>
          <button className="px-4 py-2 border-b-2 border-transparent text-slate-500 hover:text-slate-700 font-medium text-sm">
            CS405 - Machine Learning
          </button>
        </div>

        <div className="space-y-4">
          {materials.filter(m => m.course === 'CS401').map((material) => (
            <div key={material.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-900">{material.name}</h3>
                  <p className="text-xs text-slate-500">{material.size} • Uploaded on {material.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-slate-400 hover:text-brand-600 transition-colors" title="Download">
                  <Download className="h-5 w-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-600 transition-colors" title="Delete">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
          {materials.filter(m => m.course === 'CS401').length === 0 && (
            <p className="text-sm text-slate-500 text-center py-8">No materials uploaded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
