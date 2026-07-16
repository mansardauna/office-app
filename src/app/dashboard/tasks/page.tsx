"use client";

import { useState } from "react";
import { CheckSquare, Circle, CheckCircle2, Clock, Plus, Filter, X, Edit, Trash2 } from "lucide-react";

export default function TasksPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const tasks = [
    { title: "Review campaign copy draft", project: "Q3 Marketing", status: "todo", priority: "High", time: "Today 10:00 AM", due: "Today" },
    { title: "Update Jira sprint board", project: "Q3 Marketing", status: "todo", priority: "Medium", time: "Today 02:00 PM", due: "Today" },
    { title: "Submit weekly progress report", project: "Internal", status: "todo", priority: "High", time: "Today 04:30 PM", due: "Today" },
    { title: "Sync with Design team on assets", project: "Q3 Marketing", status: "done", priority: "Medium", time: "Done", due: "Today" },
    { title: "Review brand guidelines", project: "Brand Refresh", priority: "Low", due: "Next Week", status: "todo" }
  ];

  const handleEdit = (task: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedTask(task);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedTask(null);
    setModalMode("add");
    setModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Tasks</h1>
          <p className="text-slate-500 mt-1">Track your daily assignments and priorities.</p>
        </div>
        <button onClick={handleAdd} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" /> New Task
        </button>
      </div>

      <div className="card overflow-hidden p-0">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {tasks.map((task: any, i: number) => (
            <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
              <div className="flex items-center gap-4">
                <button className={`flex-shrink-0 ${task.status === 'done' ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600 hover:text-purple-500'}`}>
                  {task.status === 'done' ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                </button>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-base font-medium truncate ${task.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                    <span className="font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">{task.project}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {task.due}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${task.priority === 'High' ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/50 dark:bg-rose-900/20 dark:text-rose-400' : task.priority === 'Medium' ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-900/20 dark:text-amber-400' : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                  {task.priority} Priority
                </span>
                <div className="flex gap-2">
                  <button onClick={(e) => handleEdit(task, e)} className="p-1 text-slate-400 hover:text-purple-600 transition-colors"><Edit className="w-4 h-4" /></button>
                  <button className="p-1 text-slate-400 hover:text-rose-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">{modalMode === "add" ? "Create New Task" : "Edit Task"}</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Task Title</label>
                <input type="text" defaultValue={selectedTask?.title} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Related Project</label>
                <select defaultValue={selectedTask?.project || "None"} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-slate-50">
                  <option className="text-slate-900">None</option>
                  <option className="text-slate-900">Q3 Marketing Campaign</option>
                  <option className="text-slate-900">Brand Refresh</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select defaultValue={selectedTask?.priority || "Medium"} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-slate-50">
                    <option className="text-slate-900">High</option>
                    <option className="text-slate-900">Medium</option>
                    <option className="text-slate-900">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Due Date</label>
                  <input type="text" defaultValue={selectedTask?.due || "Today"} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" required />
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">
                  {modalMode === "add" ? "Create Task" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
