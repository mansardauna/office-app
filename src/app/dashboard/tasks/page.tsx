import { CheckCircle2, Circle, Clock } from "lucide-react";

export default function TasksPage() {
  const tasks = [
    { title: "Review campaign copy draft", project: "Q3 Marketing", status: "todo", priority: "High", time: "Today 10:00 AM" },
    { title: "Update Jira sprint board", project: "Q3 Marketing", status: "todo", priority: "Medium", time: "Today 02:00 PM" },
    { title: "Submit weekly progress report", project: "Internal", status: "todo", priority: "High", time: "Today 04:30 PM" },
    { title: "Sync with Design team on assets", project: "Q3 Marketing", status: "done", priority: "Medium", time: "Done" },
    { title: "Prepare slides for All-Hands", project: "Internal", status: "done", priority: "High", time: "Done" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Tasks</h1>
          <p className="text-slate-500 mt-1">Manage your daily deliverables and to-dos.</p>
        </div>
        <button className="btn-primary">Add Task</button>
      </div>

      <div className="card overflow-hidden p-0">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {tasks.map((task, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
              <button className={`flex-shrink-0 ${task.status === 'done' ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600 hover:text-purple-500'}`}>
                {task.status === 'done' ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
              </button>
              <div className="flex-1 min-w-0">
                <h4 className={`text-base font-medium truncate ${task.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                  <span className="font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">{task.project}</span>
                  <span className={`font-medium ${task.priority === 'High' ? 'text-rose-500' : 'text-amber-500'}`}>{task.priority} Priority</span>
                </div>
              </div>
              <div className="flex items-center text-sm text-slate-500 flex-shrink-0">
                <Clock className="w-4 h-4 mr-1.5" />
                {task.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
