"use client";

import { Video, PlayCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function LmsMyLearningPage() {
  const inProgress = [
    { title: "AI Fundamentals for Business", progress: "40%", current: "Module 1: Prompt Engineering", img: "bg-purple-100 dark:bg-purple-900/20" },
    { title: "Advanced Data Analytics", progress: "85%", current: "Module 4: Final Project", img: "bg-blue-100 dark:bg-blue-900/20" },
  ];

  const completed = [
    { title: "Workplace Communication", date: "Sep 15, 2026" },
    { title: "Agile Project Management", date: "Aug 02, 2026" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><Video className="w-8 h-8 text-purple-600" /> My Learning</h1>
        <p className="text-slate-500 mt-1">Pick up where you left off and track your progress.</p>
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">In Progress</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {inProgress.map((course, i) => (
          <div key={i} className="card flex flex-col h-full hover:shadow-md transition-shadow">
            <div className={`aspect-video rounded-lg ${course.img} mb-4 flex items-center justify-center`}>
              <PlayCircle className="w-12 h-12 text-purple-600 dark:text-purple-400 opacity-70" />
            </div>
            <h3 className="font-bold text-lg mb-2">{course.title}</h3>
            <p className="text-sm text-slate-500 mb-6">Up next: {course.current}</p>
            
            <div className="mt-auto">
              <div className="flex justify-between text-xs text-slate-500 mb-2">
                <span>Overall Progress</span>
                <span className="font-bold text-purple-600">{course.progress}</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mb-4">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: course.progress }}></div>
              </div>
              <Link href="/lms/course" className="btn-primary w-full text-sm">Resume Course</Link>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mt-12 mb-4">Completed Courses</h2>
      <div className="card p-0 overflow-hidden">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {completed.map((course, i) => (
            <div key={i} className="flex justify-between items-center p-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="font-semibold">{course.title}</span>
              </div>
              <span className="text-sm text-slate-500">Completed {course.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
