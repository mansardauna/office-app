"use client";

import { useState } from "react";
import { GraduationCap, Users, Plus, X, Edit, Trash2 } from "lucide-react";

export default function FacilitatorCohortsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedCohort, setSelectedCohort] = useState<any>(null);

  const cohorts = [
    { name: "Fall 2026 Batch", students: 120, status: "Active", progress: "45%" },
    { name: "Summer 2026 Batch", students: 95, status: "Completed", progress: "100%" },
    { name: "Spring 2027 Batch", students: 150, status: "Upcoming", progress: "0%" },
  ];

  const handleEdit = (cohort: any) => {
    setSelectedCohort(cohort);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedCohort(null);
    setModalMode("add");
    setModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><GraduationCap className="w-8 h-8 text-purple-600" /> Cohort Management</h1>
          <p className="text-slate-500 mt-1">Manage active and upcoming participant batches.</p>
        </div>
        <button onClick={handleAdd} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" /> Create Cohort
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cohorts.map((cohort, i) => (
          <div key={i} className="card group">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${cohort.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : cohort.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>
                {cohort.status}
              </span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(cohort)} className="p-1.5 text-slate-400 hover:text-purple-600 transition-colors"><Edit className="w-4 h-4" /></button>
                <button className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            
            <h3 className="font-bold text-xl mb-4">{cohort.name}</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 flex items-center gap-1.5"><Users className="w-4 h-4" /> Participants</span>
                <span className="font-medium">{cohort.students}</span>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-medium">{cohort.progress}</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                  <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: cohort.progress }}></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">{modalMode === "add" ? "Create New Cohort" : "Edit Cohort"}</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Cohort Name</label>
                <input type="text" defaultValue={selectedCohort?.name} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date</label>
                  <input type="date" className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 text-slate-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select defaultValue={selectedCohort?.status || "Upcoming"} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500">
                    <option className="text-slate-900">Upcoming</option>
                    <option className="text-slate-900">Active</option>
                    <option className="text-slate-900">Completed</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">{modalMode === "add" ? "Create Cohort" : "Save Changes"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
