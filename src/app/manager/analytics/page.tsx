"use client";

import { useState } from "react";
import { BarChart, Star, TrendingUp, X } from "lucide-react";

export default function ManagerAnalyticsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);

  const teamPerf = [
    { name: "John Doe", score: 92, status: "Excellent" },
    { name: "Jane Smith", score: 85, status: "Good" },
    { name: "Alex Wong", score: 72, status: "Needs Improvement" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><BarChart className="w-8 h-8 text-purple-600" /> Team Analytics</h1>
        <p className="text-slate-500 mt-1">Track KPI performance and conduct reviews.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center py-8">
          <TrendingUp className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
          <div className="text-4xl font-bold">88%</div>
          <p className="text-sm text-slate-500 mt-2">Avg Team KPI Score</p>
        </div>
        <div className="card text-center py-8">
          <Star className="w-8 h-8 text-amber-500 mx-auto mb-2" />
          <div className="text-4xl font-bold">95%</div>
          <p className="text-sm text-slate-500 mt-2">Task Completion Rate</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-6">Performance Reviews</h2>
        <div className="space-y-4">
          {teamPerf.map((member, i) => (
            <div key={i} className="flex justify-between items-center p-4 border border-slate-200 dark:border-slate-800 rounded-lg">
              <div>
                <h4 className="font-bold">{member.name}</h4>
                <p className="text-sm text-slate-500 mt-1">Score: {member.score}% • {member.status}</p>
              </div>
              <button 
                onClick={() => { setSelectedMember(member); setModalOpen(true); }}
                className="btn-secondary py-1.5 text-sm"
              >
                Log Review
              </button>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Log Performance Review</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Team Member</label>
                <input type="text" disabled defaultValue={selectedMember?.name} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-100 dark:bg-slate-800" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Review Notes</label>
                <textarea 
                  rows={4} 
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 resize-none" 
                  placeholder="Document key talking points and goals..."
                  required 
                ></textarea>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Save Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
