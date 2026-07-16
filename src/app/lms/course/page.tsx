import { PlayCircle, Clock, BookOpen, CheckCircle2, ChevronDown, Download } from "lucide-react";

export default function CoursePlayerPage() {
  const curriculum = [
    { module: "Module 1: Introduction to Workplace AI", duration: "45m", items: [
      { title: "What is Generative AI?", time: "10m", type: "video", completed: true },
      { title: "AI Ethics and Security", time: "15m", type: "video", completed: true },
      { title: "Prompt Engineering Basics", time: "20m", type: "video", completed: false }
    ]},
    { module: "Module 2: Automating Workflows", duration: "1h 10m", items: [
      { title: "Using AI for Email Drafting", time: "15m", type: "video", completed: false },
      { title: "Summarizing Meetings with Copilot", time: "25m", type: "video", completed: false },
      { title: "Automating Data Entry", time: "30m", type: "video", completed: false }
    ]}
  ];

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 text-slate-900 dark:text-slate-50">
      
      {/* Video Player Area */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="w-full aspect-video bg-black rounded-xl relative overflow-hidden flex items-center justify-center group cursor-pointer shadow-lg">
          <div className="absolute inset-0 bg-slate-800/80"></div>
          <PlayCircle className="w-20 h-20 text-white/80 group-hover:text-white transition-colors relative z-10" />
          <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
            <div className="w-full bg-white/30 h-1.5 rounded-full mb-2">
              <div className="bg-purple-500 h-1.5 rounded-full w-1/3"></div>
            </div>
            <div className="flex justify-between text-white text-xs font-medium">
              <span>04:12 / 10:00</span>
              <span>HD</span>
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">Prompt Engineering Basics</h1>
          <div className="flex items-center gap-4 text-sm text-slate-500 mb-6 border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> AI Fundamentals for Business</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 20m</span>
          </div>
          
          <h3 className="font-semibold text-lg mb-2">About this lesson</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
            In this lesson, you will learn the core principles of crafting effective prompts for Large Language Models. 
            We will cover context setting, constraint definition, and iterative refinement to ensure you get the exact output you need for your daily workplace tasks.
          </p>

          <div className="mt-8 p-4 bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 rounded-lg flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Download Resources</h4>
                <p className="text-xs text-slate-500">Prompting_Cheat_Sheet.pdf (1.2 MB)</p>
              </div>
            </div>
            <button className="btn-secondary text-xs px-3 py-1.5">Download</button>
          </div>
        </div>
      </div>

      {/* Curriculum Sidebar */}
      <div className="w-full md:w-80 flex-shrink-0 flex flex-col gap-4">
        <div className="card p-4">
          <h2 className="font-bold text-lg mb-1">Course Content</h2>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mb-1 mt-3">
             <div className="bg-emerald-500 h-1.5 rounded-full w-2/5"></div>
          </div>
          <p className="text-xs text-slate-500 mb-4">40% Complete</p>

          <div className="space-y-3">
            {curriculum.map((mod, i) => (
              <div key={i} className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                <button className="w-full flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left">
                  <div className="font-semibold text-sm">{mod.module}</div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>
                <div className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
                  {mod.items.map((item, j) => (
                    <div key={j} className={`p-3 flex items-start gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${!item.completed && j===2 && i===0 ? 'bg-purple-50 dark:bg-purple-900/10 border-l-2 border-purple-500' : ''}`}>
                      <div className="mt-0.5">
                        {item.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <PlayCircle className={`w-4 h-4 ${!item.completed && j===2 && i===0 ? 'text-purple-600' : 'text-slate-400'}`} />
                        )}
                      </div>
                      <div>
                        <div className={`text-sm ${!item.completed && j===2 && i===0 ? 'font-bold text-purple-700 dark:text-purple-400' : 'text-slate-700 dark:text-slate-300'}`}>
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">{item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
