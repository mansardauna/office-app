"use client";

import { useState } from "react";
import { Building, Plus, X, Edit, Trash2, Users } from "lucide-react";

export default function AdminDepartmentsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedDept, setSelectedDept] = useState<any>(null);

  const depts = [
    { name: "Marketing", head: "Sarah Manager", members: 24, status: "Active" },
    { name: "Engineering", head: "Michael Tech", members: 45, status: "Active" },
    { name: "Sales", head: "Laura Sell", members: 18, status: "Active" },
    { name: "Operations", head: "Emily Chen", members: 12, status: "Active" },
  ];

  const handleEdit = (dept: any) => {
    setSelectedDept(dept);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedDept(null);
    setModalMode("add");
    setModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><Building className="w-8 h-8 text-purple-600" /> Departments</h1>
          <p className="text-slate-500 mt-1">Manage organizational structure and teams.</p>
        </div>
        <button onClick={handleAdd} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" /> Add Department
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {depts.map((dept, i) => (
          <div key={i} className="card flex flex-col group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg">
                <Building className="w-6 h-6" />
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(dept)} className="p-1.5 text-slate-400 hover:text-purple-600 transition-colors"><Edit className="w-4 h-4" /></button>
                <button className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <h3 className="font-bold text-xl mb-1">{dept.name}</h3>
            <p className="text-sm text-slate-500 mb-6">Head: {dept.head}</p>
            
            <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-sm">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300"><Users className="w-4 h-4" /> {dept.members} Members</span>
              <span className="text-emerald-500 font-medium">{dept.status}</span>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">{modalMode === "add" ? "Create Department" : "Edit Department"}</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Department Name</label>
                <input type="text" defaultValue={selectedDept?.name} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Department Head</label>
                <input type="text" defaultValue={selectedDept?.head} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" />
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">{modalMode === "add" ? "Create" : "Save Changes"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
