"use client";

import { useState } from "react";
import { Download, FileText, BarChart3, Clock, Plus, X } from "lucide-react";

export default function ReportsPage() {
  const [modalOpen, setModalOpen] = useState(false);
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
        <button onClick={() => setModalOpen(true)} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" /> Generate New Report
        </button>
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Generate New Report</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Report Type</label>
                <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-slate-50">
                  <option className="text-slate-900">Cohort Engagement</option>
                  <option className="text-slate-900">Participant KPI Summary</option>
                  <option className="text-slate-900">System Issue Log</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date Range</label>
                <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-slate-50">
                  <option className="text-slate-900">Last 7 Days</option>
                  <option className="text-slate-900">Last 30 Days</option>
                  <option className="text-slate-900">All Time</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex items-center"><Download className="w-4 h-4 mr-2" /> Generate</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
