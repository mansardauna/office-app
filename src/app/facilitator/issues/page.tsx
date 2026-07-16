"use client";

import { useState } from "react";
import { ShieldAlert, Check, X, AlertTriangle } from "lucide-react";

export default function FacilitatorIssuesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);

  const issues = [
    { id: "ISS-001", user: "John Doe", title: "Cannot access SharePoint folder", severity: "High", status: "Open", time: "2 hrs ago" },
    { id: "ISS-002", user: "Jane Smith", title: "LMS Module 2 not loading video", severity: "Medium", status: "Open", time: "5 hrs ago" },
    { id: "ISS-003", user: "Alex Wong", title: "Need deadline extension for Task 4", severity: "Low", status: "Open", time: "1 day ago" },
  ];

  const handleResolveClick = (issue: any) => {
    setSelectedIssue(issue);
    setModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><ShieldAlert className="w-8 h-8 text-purple-600" /> Issues Queue</h1>
        <p className="text-slate-500 mt-1">Resolve platform access issues and participant requests.</p>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {issues.map((issue, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
              <div className="flex items-start gap-4 mb-4 sm:mb-0">
                <div className={`p-2 rounded-lg mt-1 ${issue.severity === 'High' ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/20' : issue.severity === 'Medium' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/20' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/20'}`}>
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-400">{issue.id}</span>
                    <span className="text-xs text-slate-500">• {issue.user}</span>
                    <span className="text-xs text-slate-500">• {issue.time}</span>
                  </div>
                  <h3 className="font-bold text-lg">{issue.title}</h3>
                </div>
              </div>
              <button onClick={() => handleResolveClick(issue)} className="btn-secondary whitespace-nowrap">
                <Check className="w-4 h-4 mr-2" /> Resolve
              </button>
            </div>
          ))}
          {issues.length === 0 && (
            <div className="p-12 text-center text-slate-500">
              No active issues in the queue.
            </div>
          )}
        </div>
      </div>

      {modalOpen && selectedIssue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-lg animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Resolve Issue</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-2 text-sm text-slate-500">
                <span className="font-bold">{selectedIssue.id}</span>
                <span>• {selectedIssue.user}</span>
              </div>
              <h3 className="font-semibold text-lg">{selectedIssue.title}</h3>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Resolution Notes</label>
                <textarea 
                  rows={4} 
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 resize-none" 
                  placeholder="Detail how this issue was resolved..."
                  required 
                ></textarea>
              </div>
              
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex items-center">
                  <Check className="w-4 h-4 mr-2" /> Mark as Resolved
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
