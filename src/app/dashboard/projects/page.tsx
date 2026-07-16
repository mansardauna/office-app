export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
        <button className="btn-primary">New Project Request</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Active Projects */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h2 className="font-semibold text-lg">Active (1)</h2>
          </div>
          <div className="card hover:shadow-md cursor-pointer transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 rounded">Marketing</span>
              <span className="text-xs text-slate-500 font-medium">Due in 5 days</span>
            </div>
            <h3 className="font-bold mb-2">Q3 Marketing Campaign Launch</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">Develop and execute the go-to-market strategy for the new enterprise product suite.</p>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 mb-2">
              <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '65%' }}></div>
            </div>
            <div className="text-xs text-slate-500 text-right">65% Complete</div>
          </div>
        </div>

        {/* Upcoming Projects */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h2 className="font-semibold text-lg">Upcoming (2)</h2>
          </div>
          {[
            { title: "Website Redesign Phase 2", dept: "Design", date: "Starts Oct 1" },
            { title: "Competitor Analysis Q4", dept: "Strategy", date: "Starts Oct 15" }
          ].map((proj, i) => (
            <div key={i} className="card hover:shadow-md cursor-pointer transition-all opacity-75 hover:opacity-100">
              <div className="flex justify-between items-start mb-2">
                <span className="px-2 py-1 text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700">{proj.dept}</span>
                <span className="text-xs text-slate-500 font-medium">{proj.date}</span>
              </div>
              <h3 className="font-bold text-slate-700 dark:text-slate-300">{proj.title}</h3>
            </div>
          ))}
        </div>

        {/* Completed Projects */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h2 className="font-semibold text-lg">Completed (1)</h2>
          </div>
          <div className="card hover:shadow-md cursor-pointer transition-all bg-slate-50 dark:bg-slate-900/50">
            <div className="flex justify-between items-start mb-2">
              <span className="px-2 py-1 text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 rounded">Operations</span>
              <span className="text-xs text-emerald-600 font-medium">Done</span>
            </div>
            <h3 className="font-bold text-slate-600 dark:text-slate-400">Onboarding Documentation Revamp</h3>
            <div className="mt-4 flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-600 border-2 border-white dark:border-slate-900"></div>
              <div className="w-6 h-6 rounded-full bg-slate-400 dark:bg-slate-500 border-2 border-white dark:border-slate-900"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
