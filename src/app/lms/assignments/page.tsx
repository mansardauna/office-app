"use client";

import { useState } from "react";
import { FileCheck, Upload, X, Clock, CheckCircle2 } from "lucide-react";

export default function LmsAssignmentsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);

  const assignments = [
    { id: 1, title: "Module 1: Market Analysis Draft", course: "Data Analytics", due: "Tomorrow, 5:00 PM", status: "Pending" },
    { id: 2, title: "Final Capstone Presentation", course: "Agile Project Management", due: "Next Week", status: "Pending" },
  ];

  const submitted = [
    { id: 3, title: "Week 1 Reflection", course: "Workplace Communication", grade: "95/100" },
  ];

  const handleUploadClick = (assignment: any) => {
    setSelectedAssignment(assignment);
    setModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><FileCheck className="w-8 h-8 text-purple-600" /> Assignments</h1>
        <p className="text-slate-500 mt-1">Submit your coursework and view your grades.</p>
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">Pending Submissions</h2>
      <div className="space-y-4">
        {assignments.map((item) => (
          <div key={item.id} className="card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-1">{item.course}</div>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-sm text-amber-600 dark:text-amber-500 flex items-center gap-1 mt-2">
                <Clock className="w-4 h-4" /> Due: {item.due}
              </p>
            </div>
            <button onClick={() => handleUploadClick(item)} className="btn-primary shrink-0">
              <Upload className="w-4 h-4 mr-2" /> Upload Work
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mt-12 mb-4">Graded Work</h2>
      <div className="card p-0 overflow-hidden">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {submitted.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-4">
              <div>
                <div className="text-xs text-slate-500 mb-1">{item.course}</div>
                <h4 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {item.title}
                </h4>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-500">Grade</div>
                <div className="font-bold text-emerald-500">{item.grade}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Submit Assignment</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6">
              <h3 className="font-semibold">{selectedAssignment.title}</h3>
              <p className="text-xs text-slate-500">{selectedAssignment.course}</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 text-center bg-slate-50 dark:bg-slate-900/50 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOCX, or ZIP (max. 10MB)</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Additional Comments (Optional)</label>
                <textarea 
                  rows={2} 
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 resize-none" 
                  placeholder="Notes for your facilitator..."
                ></textarea>
              </div>
              
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex items-center">
                  Submit Work
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
