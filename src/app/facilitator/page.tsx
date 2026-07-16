import { ShieldAlert, Users, Target, Activity } from "lucide-react";

export default function FacilitatorPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Facilitator Dashboard</h1>
          <p className="text-slate-500 mt-1">Monitor programme delivery and support participants.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Cohorts", value: "3", icon: <Users className="w-5 h-5 text-purple-500" /> },
          { label: "Total Participants", value: "142", icon: <Target className="w-5 h-5 text-emerald-500" /> },
          { label: "Open Issues", value: "5", icon: <ShieldAlert className="w-5 h-5 text-rose-500" /> },
          { label: "Avg Engagement", value: "91%", icon: <Activity className="w-5 h-5 text-indigo-500" /> }
        ].map((stat, i) => (
          <div key={i} className="card flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-slate-500">{stat.label}</h3>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold">{stat.value}</span>
              </div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card">
          <h2 className="text-xl font-semibold mb-6">Cohort Engagement</h2>
          <div className="h-64 flex items-end gap-4">
            {/* Mock Chart */}
            {[60, 80, 75, 90, 85, 95, 92].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-purple-100 dark:bg-purple-900/30 rounded-t-sm relative group cursor-pointer" style={{ height: '100%' }}>
                  <div className="absolute bottom-0 w-full bg-purple-500 rounded-t-sm transition-all group-hover:bg-purple-400" style={{ height: `${height}%` }}></div>
                </div>
                <span className="text-xs text-slate-500">Week {i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Issue Queue</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 text-xs font-medium">5 Action Required</span>
          </div>
          <div className="space-y-4">
            {[
              { user: "Jane Smith", issue: "Missed 3 days of standups", severity: "high" },
              { user: "Mike Johnson", issue: "Struggling with Jira setup", severity: "medium" },
              { user: "Alex Wong", issue: "Requested department transfer", severity: "medium" }
            ].map((issue, i) => (
              <div key={i} className="p-3 border-l-4 border-rose-500 bg-slate-50 dark:bg-slate-900 rounded-r-lg shadow-sm">
                <h4 className="font-medium text-sm">{issue.user}</h4>
                <p className="text-xs text-slate-500 mt-1">{issue.issue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
