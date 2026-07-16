import Link from "next/link";
import { PlayCircle, Clock, Star, BookOpen } from "lucide-react";

export default function LmsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Learning Centre</h1>
          <p className="text-slate-500 mt-1">Optional short courses to support your workplace performance.</p>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {["All Courses", "Microsoft 365", "Google Workspace", "Business Analysis", "Leadership", "Communication", "AI Fundamentals"].map((cat, i) => (
          <button key={i} className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700'}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Course */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-8 md:p-12">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold mb-4">
            Recommended for you
          </span>
          <h2 className="text-3xl font-bold mb-4">AI Fundamentals for Business</h2>
          <p className="text-purple-100 mb-8 max-w-lg leading-relaxed">
            Learn how to leverage AI tools like ChatGPT and Copilot in your daily workplace workflows to increase productivity.
          </p>
          <div className="flex gap-4">
          <Link href="/lms/course" className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold flex items-center hover:bg-purple-50 transition-colors w-fit">
            <PlayCircle className="w-5 h-5 mr-2" />
            Start Learning
          </Link>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      </div>

      {/* Course Grid */}
      <div>
        <h3 className="text-xl font-semibold mb-6">Popular Courses</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Advanced Excel Modeling", author: "Finance Dept", duration: "2h 15m", rating: "4.9" },
            { title: "Effective Business Writing", author: "Comms Dept", duration: "1h 30m", rating: "4.7" },
            { title: "Jira Agile Workflows", author: "Tech Dept", duration: "45m", rating: "4.8" },
            { title: "Conflict Resolution", author: "HR Dept", duration: "1h 10m", rating: "4.6" },
            { title: "Data Visualization in Figma", author: "Design Dept", duration: "2h", rating: "4.9" },
            { title: "Intro to Customer Success", author: "CS Dept", duration: "1h 45m", rating: "4.5" },
          ].map((course, i) => (
            <Link href="/lms/course" key={i} className="card group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col h-full">
              <div className="aspect-video rounded-lg bg-slate-100 dark:bg-slate-700/50 mb-4 flex items-center justify-center group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20 transition-colors">
                <BookOpen className="w-10 h-10 text-slate-300 dark:text-slate-600 group-hover:text-purple-500 transition-colors" />
              </div>
              <h4 className="font-semibold text-lg line-clamp-2 mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{course.title}</h4>
              <p className="text-sm text-slate-500 mb-4 mt-auto">By {course.author}</p>
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium pt-4 border-t border-slate-100 dark:border-slate-700/50">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.duration}</span>
                <span className="flex items-center gap-1 text-amber-500"><Star className="w-4 h-4 fill-amber-500" /> {course.rating}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
