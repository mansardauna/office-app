"use client";

import { useState } from "react";
import { CheckSquare, X, Check, Eye } from "lucide-react";

export default function ManagerApprovalsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const approvals = [
    { id: 1, author: "John Doe", task: "Q3 Marketing Campaign Draft", date: "Today", status: "Pending" },
    { id: 2, author: "Jane Smith", task: "Competitor Analysis Report", date: "Yesterday", status: "Pending" },
  ];

  const handleReviewClick = (item: any) => {
    setSelectedTask(item);
    setModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><CheckSquare className="w-8 h-8 text-purple-600" /> Pending Approvals</h1>
        <p className="text-slate-500 mt-1">Review and approve work submitted by your team.</p>
      </div>

      <div className="card">
        <div className="space-y-4">
          {approvals.map((item) => (
            <div key={item.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
              <div>
                <h4 className="font-semibold">{item.task}</h4>
                <p className="text-sm text-slate-500 mt-1">Submitted by {item.author} • {item.date}</p>
              </div>
              <button onClick={() => handleReviewClick(item)} className="btn-primary py-2 text-sm">
                <Eye className="w-4 h-4 mr-2" /> Review
              </button>
            </div>
          ))}
          {approvals.length === 0 && (
            <p className="text-center text-slate-500 py-8">You're all caught up!</p>
          )}
        </div>
      </div>

      {modalOpen && selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-lg animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Review Submission</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="text-sm text-slate-500 mb-1">Task Details</div>
              <h3 className="font-semibold text-lg">{selectedTask.task}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Submitted by: {selectedTask.author}</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Feedback</label>
                <textarea 
                  rows={4} 
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 resize-none" 
                  placeholder="Provide constructive feedback..."
                  required 
                ></textarea>
              </div>
              
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Request Changes</button>
                <button type="submit" className="btn-primary flex items-center">
                  <Check className="w-4 h-4 mr-2" /> Approve Work
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
