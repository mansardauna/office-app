import Link from "next/link";
import { ArrowRight, Briefcase, Users, LayoutDashboard, Target } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col items-center bg-white dark:bg-slate-900">
        {/* Hero Section */}
        <section className="w-full max-w-7xl px-6 py-24 md:py-32 flex flex-col items-center text-center space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-sm font-medium text-purple-600 dark:text-purple-400">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 mr-2"></span>
            Not an online course. A digital workplace.
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-black dark:text-white max-w-4xl">
            Bridge the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">education and employment</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Gain practical workplace experience by working in teams, using real business tools, and completing projects before securing employment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/login" className="btn-primary text-lg px-8 py-4 shadow-md">
              Enter Digital Workplace
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="#how-it-works" className="btn-secondary text-lg px-8 py-4 bg-white border border-slate-200">
              How it works
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="how-it-works" className="w-full max-w-7xl px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Briefcase className="w-8 h-8 text-purple-500" />,
              title: "Real Departments",
              desc: "Join Product, Engineering, Marketing, and operate just like a real startup."
            },
            {
              icon: <LayoutDashboard className="w-8 h-8 text-indigo-500" />,
              title: "Industry Tools",
              desc: "Work with Jira, Teams, GitHub, Figma, and Google Workspace daily."
            },
            {
              icon: <Users className="w-8 h-8 text-purple-500" />,
              title: "Collaborative Teams",
              desc: "Work alongside managers and peers in daily standups and sprint planning."
            },
            {
              icon: <Target className="w-8 h-8 text-rose-500" />,
              title: "Live Projects",
              desc: "Deliver real-world outcomes, get feedback, and build a verifiable portfolio."
            }
          ].map((feature, i) => (
            <div key={i} className="card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-3 inline-block mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
