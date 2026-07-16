import Link from "next/link";
import Footer from "@/components/Footer";
import { CheckCircle2, ChevronLeft, ChevronRight, Clock, FileText, Monitor, ShieldCheck, Zap, Building2 } from "lucide-react";

export default function Home() {
  return (
    <>
      <main className="flex-1 flex flex-col items-center bg-white dark:bg-slate-900 w-full overflow-x-hidden">
        
        {/* 1. Hero Section (Purple Background) */}
        <section className="w-full bg-purple-600 dark:bg-purple-900 pb-32 flex flex-col items-center text-center relative px-6">
          {/* Custom Landing Page Header */}
          <nav className="w-full max-w-6xl mx-auto h-24 flex items-center justify-between text-white z-20">
            <Link href="/" className="flex items-center gap-2 group">
              <Building2 className="w-6 h-6" />
              <span className="font-bold text-xl tracking-wider uppercase">YFEEY</span>
            </Link>
            <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest uppercase">
              <Link href="#" className="hover:text-purple-200 transition-colors">Home</Link>
              <Link href="#" className="hover:text-purple-200 transition-colors">Features</Link>
              <Link href="#" className="hover:text-purple-200 transition-colors">About</Link>
              <Link href="#" className="hover:text-purple-200 transition-colors">Testimonial</Link>
              <Link href="#" className="hover:text-purple-200 transition-colors">Pricing</Link>
            </div>
            <Link href="/login" className="px-6 py-2 border-2 border-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-purple-600 transition-colors hidden sm:block">
              Try Demo
            </Link>
          </nav>

          <div className="max-w-4xl animate-fade-in-up mt-12">
            <p className="text-purple-200 uppercase tracking-widest text-sm font-semibold mb-4">best software for your office</p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8">
              TRY YFEEY TODAY!
            </h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto leading-relaxed mb-8 opacity-90">
              Gain practical workplace experience by working in teams, using real business tools, and completing projects before securing employment.
            </p>
          </div>
          
          {/* Laptop Mockup Overlapping */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-48 w-full max-w-4xl px-4 z-10 hidden md:block">
            <div className="bg-slate-800 rounded-t-xl p-3 shadow-2xl border-b-4 border-slate-700">
              <div className="bg-white rounded-lg overflow-hidden aspect-[16/10] relative">
                {/* CSS Mockup Dashboard inside laptop */}
                <div className="absolute inset-0 flex flex-col">
                  <div className="h-12 border-b bg-slate-50 flex items-center px-4 justify-between">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    </div>
                    <div className="h-4 w-32 bg-slate-200 rounded"></div>
                  </div>
                  <div className="flex-1 flex bg-slate-100 p-6 gap-6">
                    <div className="w-48 bg-white rounded shadow-sm p-4 space-y-4">
                      <div className="h-4 w-24 bg-slate-200 rounded"></div>
                      <div className="h-4 w-full bg-slate-100 rounded"></div>
                      <div className="h-4 w-full bg-slate-100 rounded"></div>
                    </div>
                    <div className="flex-1 space-y-6">
                      <div className="flex gap-4">
                        <div className="h-24 flex-1 bg-white rounded shadow-sm p-4"><div className="h-4 w-16 bg-emerald-100 rounded mb-2"></div><div className="h-8 w-12 bg-slate-200 rounded"></div></div>
                        <div className="h-24 flex-1 bg-white rounded shadow-sm p-4"><div className="h-4 w-16 bg-blue-100 rounded mb-2"></div><div className="h-8 w-12 bg-slate-200 rounded"></div></div>
                        <div className="h-24 flex-1 bg-white rounded shadow-sm p-4"><div className="h-4 w-16 bg-purple-100 rounded mb-2"></div><div className="h-8 w-12 bg-slate-200 rounded"></div></div>
                      </div>
                      <div className="h-48 w-full bg-white rounded shadow-sm p-4">
                        <div className="h-4 w-32 bg-slate-200 rounded mb-4"></div>
                        <div className="h-full w-full bg-slate-50 rounded border border-slate-100"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-4 bg-slate-300 rounded-b-xl w-[105%] -ml-[2.5%] relative shadow-xl">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 w-32 h-2 bg-slate-400 rounded-b-md"></div>
            </div>
          </div>
        </section>

        {/* Space for mockup overlap */}
        <div className="h-24 md:h-64 w-full bg-white dark:bg-slate-900"></div>

        {/* 2. Features Section (2x3 Grid) */}
        <section className="w-full max-w-5xl px-6 py-20 flex flex-col items-center">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Best software to manage</h2>
            <h3 className="text-2xl font-semibold text-purple-600 dark:text-purple-400">your office work and workers!</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-16 w-full">
            {[
              { icon: <ShieldCheck className="w-6 h-6 text-white" />, color: "bg-blue-500", title: "SPECIAL LOGIN SYSTEM", desc: "Role-based dashboards for Participants, Managers, Facilitators, and Admins to ensure secure access." },
              { icon: <Clock className="w-6 h-6 text-white" />, color: "bg-slate-800", title: "TIME TRACKING", desc: "Keep track of assignment deadlines and cohort progress seamlessly with real-time updates." },
              { icon: <FileText className="w-6 h-6 text-white" />, color: "bg-amber-500", title: "MAKE NOTES EASILY", desc: "Collaborate on tasks, leave constructive feedback on approvals, and resolve issues instantly." },
              { icon: <Monitor className="w-6 h-6 text-white" />, color: "bg-slate-600", title: "CALCULATE DAILY COST", desc: "Track organizational KPIs and monitor performance analytics for your whole team." },
              { icon: <Zap className="w-6 h-6 text-white" />, color: "bg-blue-400", title: "ONE CLICK CLEANING", desc: "Streamlined interfaces allow users to clear notifications and manage their active queues easily." },
              { icon: <CheckCircle2 className="w-6 h-6 text-white" />, color: "bg-rose-400", title: "DAILY REPORT", desc: "Generate robust cohort and system engagement reports with our built-in automated tools." },
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                <div className={`shrink-0 w-12 h-12 rounded-lg flex items-center justify-center shadow-md ${feature.color}`}>
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wider uppercase mb-2 text-slate-800 dark:text-slate-200">{feature.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Showcase Section Split Layout */}
        <section className="w-full max-w-6xl px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold leading-tight text-slate-900 dark:text-white">
              No more confusion and complex to<br/>manage your office.
            </h2>
            <p className="text-slate-500 leading-relaxed">
              Yfeey Office Suite brings all your collaborative learning, task management, and team communication into one unified, elegant workspace. Eliminate the friction of switching between fragmented tools.
            </p>
            <div className="flex gap-12 pt-4">
              <div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">13</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Components</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">0+</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Themes</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">Unlimited</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Users</div>
              </div>
            </div>
          </div>
          
          {/* iMac Mockup */}
          <div className="relative mt-8 lg:mt-0">
            <div className="bg-black rounded-xl p-2 shadow-2xl">
              <div className="bg-slate-100 rounded-lg overflow-hidden aspect-[16/10] relative flex">
                <div className="w-1/4 bg-slate-900 p-4 border-r border-slate-800 flex flex-col gap-4">
                  <div className="h-6 w-2/3 bg-slate-800 rounded"></div>
                  <div className="h-3 w-full bg-slate-800 rounded"></div>
                  <div className="h-3 w-full bg-slate-800 rounded"></div>
                  <div className="h-3 w-2/3 bg-slate-800 rounded"></div>
                </div>
                <div className="flex-1 bg-white p-6 flex flex-col">
                  <div className="h-8 border-b flex items-center justify-between pb-4 mb-4">
                    <div className="h-4 w-32 bg-slate-200 rounded"></div>
                    <div className="h-6 w-24 bg-purple-100 rounded-full"></div>
                  </div>
                  <div className="flex-1 relative overflow-hidden rounded border border-slate-100 bg-slate-50 flex items-end">
                     <div className="w-full h-1/2 bg-gradient-to-t from-purple-500/20 to-transparent"></div>
                     <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-indigo-500/30 to-transparent"></div>
                  </div>
                </div>
              </div>
              <div className="h-8 flex items-center justify-center bg-zinc-200 mt-2 rounded-b-xl border-t border-zinc-300">
                <div className="w-2 h-2 rounded-full bg-zinc-400"></div>
              </div>
            </div>
            <div className="w-32 h-24 mx-auto bg-gradient-to-b from-zinc-300 to-zinc-400 shadow-xl clip-path-stand relative -mt-4 -z-10"></div>
            <div className="w-48 h-2 mx-auto bg-zinc-300 rounded-full shadow-md"></div>
          </div>
        </section>

        {/* 4. CTA Banner */}
        <section className="w-full bg-purple-500 py-16 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-2">Need a perfect software to manage everything?</h2>
              <p className="text-purple-100 text-sm opacity-90 max-w-2xl">
                Start streamlining your workflows, enhancing team collaboration, and tracking real-time KPI progress within minutes.
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              <Link href="/login" className="px-6 py-2 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-purple-600 transition-colors text-sm uppercase tracking-wide">Purchase Now</Link>
              <Link href="/login" className="px-6 py-2 border-2 border-transparent bg-white text-purple-600 rounded-full font-bold hover:bg-purple-50 transition-colors text-sm uppercase tracking-wide">Try Our Demo</Link>
            </div>
          </div>
        </section>

        {/* 5. Testimonial Section */}
        <section className="w-full max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="text-xl text-slate-500 mb-16">
            More than <span className="text-purple-600 font-bold">20,000+ Customers</span>, see some wishes here.
          </h2>
          
          <div className="flex items-center justify-between gap-8">
            <button className="p-3 rounded-full bg-slate-100 text-slate-400 hover:bg-purple-100 hover:text-purple-600 transition-colors shrink-0">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <p className="text-xl text-slate-600 dark:text-slate-300 italic leading-relaxed mb-8">
                "Yfeey Office Suite completely transformed how our team handles project sprints. The built-in LMS and performance analytics allowed our managers to track growth in real-time."
              </p>
              <div className="font-bold text-slate-900 dark:text-white">David Ramon</div>
              <div className="text-sm text-slate-400 mt-1">Project Manager, UI&UX Studio</div>
            </div>
            <button className="p-3 rounded-full bg-slate-900 text-white hover:bg-purple-600 transition-colors shrink-0 shadow-lg">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* 6. Footer CTA Mockup Showcase */}
        <section className="w-full px-6 py-20 flex flex-col items-center bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
          <div className="relative w-full max-w-4xl h-64 md:h-96 flex items-end justify-center mb-16">
            {/* Left Mockup */}
            <div className="absolute left-[10%] bottom-0 w-[40%] bg-black rounded-lg p-1.5 shadow-2xl opacity-80 transform -rotate-6 scale-90 translate-y-8 z-0 hidden sm:block">
               <div className="bg-slate-900 aspect-[16/10] rounded border border-slate-800 p-4"><div className="w-1/3 h-full border-r border-slate-800"></div></div>
            </div>
            {/* Right Mockup */}
            <div className="absolute right-[10%] bottom-0 w-[40%] bg-black rounded-lg p-1.5 shadow-2xl opacity-80 transform rotate-6 scale-90 translate-y-8 z-0 hidden sm:block">
               <div className="bg-white aspect-[16/10] rounded border border-slate-200 p-4"><div className="w-full h-1/2 bg-blue-50 mb-2"></div><div className="w-full h-1/3 bg-purple-50"></div></div>
            </div>
            {/* Center Mockup */}
            <div className="absolute bottom-0 w-[90%] sm:w-[60%] bg-black rounded-xl p-2 shadow-2xl z-10">
               <div className="bg-white aspect-[16/10] rounded-lg overflow-hidden flex flex-col">
                 <div className="h-6 border-b flex justify-center items-center"><div className="h-2 w-16 bg-slate-200 rounded"></div></div>
                 <div className="flex-1 bg-slate-50 p-4 grid grid-cols-2 gap-4">
                   <div className="bg-white shadow-sm rounded border border-slate-100"></div>
                   <div className="bg-white shadow-sm rounded border border-slate-100"></div>
                 </div>
               </div>
               <div className="h-6 bg-zinc-200 mt-1 rounded-b-xl flex items-center justify-center border-t border-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-zinc-400"></div></div>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-2">
            Our software is totally customisable and<br/>easy to use, <span className="text-purple-600">no need to know anything!</span>
          </h2>
          <div className="mt-8">
            <Link href="/login" className="btn-primary px-8 py-3 rounded-full uppercase tracking-widest text-sm shadow-xl shadow-purple-500/20">
              Purchase Now
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      
      {/* Required CSS for iMac stand clip-path */}
      <style dangerouslySetInnerHTML={{__html: `
        .clip-path-stand {
          clip-path: polygon(20% 0, 80% 0, 100% 100%, 0% 100%);
        }
      `}} />
    </>
  );
}
