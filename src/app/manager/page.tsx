"use client";

import { useState } from "react";
import { Users, AlertCircle, CheckCircle2, TrendingUp, X, Check } from "lucide-react";

export default function ManagerPage() {
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const pendingSubmissions = [
    { id: 1, author: "John Doe", task: "Q3 Marketing Campaign Draft", time: "2 hours ago", status: "Pending Review" },
    { id: 2, author: "Jane Smith", task: "Competitor Analysis Report", time: "4 hours ago", status: "Pending Review" },
    { id: 3, author: "Mike Johnson", task: "Social Media Assets", time: "Yesterday", status: "Pending Review" }
  ];

  const handleReviewClick = (item: any) => {
    setSelectedTask(item);
    setReviewModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manager Dashboard</h1>
          <p className="text-slate-500 mt-1">Supervise your team and review project submissions.</p>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Team Size", value: "8", color: "text-purple-500" },
          { label: "Pending Approvals", value: "12", color: "text-amber-500" },
          { label: "Avg KPI Score", value: "88%", color: "text-emerald-500" },
          { label: "Team Attendance", value: "95%", color: "text-indigo-500" }
        ].map((stat, i) => (
          <div key={i} className="card">
            <h3 className="text-sm font-medium text-slate-500">{stat.label}</h3>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending Approvals */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Pending Submissions</h2>
          <div className="space-y-4">
            {pendingSubmissions.map((item) => (
              <div key={item.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                <div>
                  <h4 className="font-medium text-sm">{item.task}</h4>
                  <p className="text-xs text-slate-500 mt-1">Submitted by {item.author} • {item.time}</p>
                </div>
                <button onClick={() => handleReviewClick(item)} className="btn-secondary text-xs py-1.5 px-3">
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Team KPI Overview */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Team Performance (Weekly)</h2>
          <div className="space-y-4">
            {[
              { name: "John Doe", score: 92, trend: "up" },
              { name: "Jane Smith", score: 85, trend: "down" },
              { name: "Mike Johnson", score: 96, trend: "up" },
              { name: "Sarah Williams", score: 78, trend: "down" }
            ].map((member, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-medium">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-sm font-medium">{member.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-24 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className={`h-2 rounded-full ${member.score >= 90 ? 'bg-emerald-500' : member.score >= 80 ? 'bg-purple-500' : 'bg-amber-500'}`} style={{ width: `${member.score}%` }}></div>
                  </div>
                  <span className="text-sm font-medium w-8 text-right">{member.score}%</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 btn-primary py-2 text-sm">Conduct Performance Reviews</button>
        </div>
      </div>

      {/* Review Modal */}
      {reviewModalOpen && selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-lg animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Review Submission</h2>
              <button onClick={() => setReviewModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="text-sm text-slate-500 mb-1">Task Details</div>
              <h3 className="font-semibold text-lg">{selectedTask.task}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Submitted by: {selectedTask.author}</p>
              <div className="mt-4 flex gap-2">
                <a href="#" className="text-sm text-purple-600 hover:underline flex items-center">
                  View Document in Word <TrendingUp className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setReviewModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Feedback</label>
                <textarea 
                  rows={4} 
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 resize-none text-slate-900 dark:text-slate-50" 
                  placeholder="Provide constructive feedback..."
                  required 
                ></textarea>
              </div>
              
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setReviewModalOpen(false)} className="btn-secondary">Request Changes</button>
                <button type="submit" className="btn-primary flex items-center">
                  <Check className="w-4 h-4 mr-2" />
                  Approve Work
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
