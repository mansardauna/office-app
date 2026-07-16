import { Download, FileText, BarChart3, Clock } from "lucide-react";

export default function ReportsPage() {
  const reports = [
    { title: "Monthly Cohort Engagement", type: "Analytics", date: "Oct 1, 2026", size: "2.4 MB" },
    { title: "Participant KPI Summary", type: "Performance", date: "Sep 28, 2026", size: "1.1 MB" },
    { title: "System Issue Log", type: "Compliance", date: "Sep 25, 2026", size: "450 KB" },
    { title: "LMS Completion Rates", type: "Learning", date: "Sep 15, 2026", size: "3.2 MB" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Programme Reports</h1>
          <p className="text-slate-500 mt-1">Download and analyze platform data.</p>
        </div>
        <button className="btn-primary">Generate New Report</button>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {reports.map((report, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
              <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <div className="p-3 bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400 rounded-lg">
                  {report.type === 'Analytics' ? <BarChart3 className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{report.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Generated {report.date}</span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>
              <button className="btn-secondary whitespace-nowrap">
                <Download className="w-4 h-4 mr-2" /> Download CSV
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
