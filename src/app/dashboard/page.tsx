import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  MoreVertical,
  CheckCircle2,
  Video
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Good morning, John</h1>
          <p className="text-slate-500 mt-1">Here is what's happening in your digital workplace today.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
            Clocked In (09:00 AM)
          </span>
          <button className="btn-primary">
            Join Daily Standup
            <Video className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Overall KPI Score", value: "92%", trend: "+2.5%", color: "text-purple-500" },
          { label: "Tasks Completed", value: "24", trend: "+4", color: "text-emerald-500" },
          { label: "Attendance", value: "100%", trend: "0%", color: "text-indigo-500" },
          { label: "Learning Progress", value: "65%", trend: "+5%", color: "text-purple-500" }
        ].map((stat, i) => (
          <div key={i} className="card">
            <h3 className="text-sm font-medium text-slate-500">{stat.label}</h3>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold">{stat.value}</span>
              <span className={`text-sm font-medium flex items-center ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-slate-400'}`}>
                {stat.trend.startsWith('+') && <TrendingUp className="w-3 h-3 mr-1" />}
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area (Projects & Tasks) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Project */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Current Project</h2>
              <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="w-5 h-5" /></button>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 tracking-wider uppercase mb-1">Live Project</div>
                  <h3 className="text-lg font-bold">Q3 Marketing Campaign Launch</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 rounded-full">
                  In Progress
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                Develop and execute the go-to-market strategy for the new enterprise product suite.
              </p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Progress</span>
                  <span className="text-slate-500">65%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button className="btn-secondary flex-1 text-sm">View Brief</button>
                <button className="btn-primary flex-1 text-sm">Open Workspace (Teams)</button>
              </div>
            </div>
          </div>

          {/* Today's Tasks */}
          <div className="card">
             <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Today's Tasks</h2>
              <span className="text-sm text-purple-600 font-medium cursor-pointer hover:underline">View All</span>
            </div>
            <div className="space-y-3">
              {[
                { title: "Review campaign copy draft", time: "10:00 AM", status: "pending" },
                { title: "Sync with Design team on assets", time: "11:30 AM", status: "completed" },
                { title: "Update Jira sprint board", time: "02:00 PM", status: "pending" },
                { title: "Submit weekly progress report", time: "04:30 PM", status: "pending" },
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-800">
                  <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${task.status === 'completed' ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 dark:border-slate-600'}`}>
                    {task.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium ${task.status === 'completed' ? 'text-slate-400 line-through' : ''}`}>{task.title}</h4>
                    <p className="text-xs text-slate-500 flex items-center mt-1">
                      <Clock className="w-3 h-3 mr-1" /> {task.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar Area (Schedule & Updates) */}
        <div className="space-y-8">
          
          {/* Schedule */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Schedule</h2>
            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 space-y-6">
              {[
                { title: "Daily Standup", time: "09:30 AM", type: "meeting" },
                { title: "1:1 with Manager", time: "11:00 AM", type: "review" },
                { title: "Marketing All-Hands", time: "02:00 PM", type: "meeting" },
              ].map((event, i) => (
                <div key={i} className="relative pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-2 border-purple-500"></div>
                  <h4 className="text-sm font-medium">{event.title}</h4>
                  <p className="text-xs text-slate-500 flex items-center mt-1">
                    <Calendar className="w-3 h-3 mr-1" /> {event.time}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Feedback */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Recent Feedback</h2>
            <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-medium">
                  SM
                </div>
                <div>
                  <div className="text-sm font-medium">Sarah Manager</div>
                  <div className="text-xs text-slate-500">2 hours ago</div>
                </div>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                "Great job on the competitive analysis presentation today. Your attention to detail really stood out."
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
