"use client";

import Link from "next/link";
import { Building2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState("Participant");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "Manager") router.push("/manager");
    else if (role === "Facilitator") router.push("/facilitator");
    else if (role === "Admin") router.push("/admin");
    else router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-900">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-slate-100 dark:border-slate-700">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-purple-600 p-2 rounded-xl group-hover:bg-purple-500 transition-colors shadow-sm">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-black dark:text-white">Yfeey office suite</span>
          </Link>
        </div>
        
        <h2 className="text-2xl font-bold text-center mb-2 text-black dark:text-white">Welcome Back</h2>
        <p className="text-slate-500 text-center mb-10">Sign in to your digital workplace</p>

        <form className="space-y-6" onSubmit={handleLogin}>
          
          {/* Role Selector (Demo purpose) */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Select Demo Role
            </label>
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-600 cursor-pointer"
            >
              <option>Participant</option>
              <option>Manager</option>
              <option>Facilitator</option>
              <option>Admin</option>
            </select>
          </div>

          <div className="relative">
            <input 
              type="email" 
              id="email"
              required
              className="peer w-full border-b-2 border-slate-300 dark:border-slate-600 bg-transparent py-2.5 text-slate-900 dark:text-white placeholder-transparent focus:border-purple-600 focus:outline-none transition-colors"
              placeholder="name@organization.com"
            />
            <label 
              htmlFor="email" 
              className="absolute left-0 -top-3.5 text-sm text-slate-500 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-purple-600"
            >
              Organization Email
            </label>
          </div>
          
          <div className="relative">
            <input 
              type="password" 
              id="password"
              required
              className="peer w-full border-b-2 border-slate-300 dark:border-slate-600 bg-transparent py-2.5 text-slate-900 dark:text-white placeholder-transparent focus:border-purple-600 focus:outline-none transition-colors"
              placeholder="••••••••"
            />
            <label 
              htmlFor="password" 
              className="absolute left-0 -top-3.5 text-sm text-slate-500 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-purple-600"
            >
              Password
            </label>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500" />
              <span className="text-sm text-slate-600 dark:text-slate-400">Remember me</span>
            </label>
            <a href="#" className="text-sm text-purple-600 hover:text-purple-700 font-medium transition-colors">Forgot password?</a>
          </div>

          <button type="submit" className="btn-primary w-full mt-8 py-3 text-base flex items-center justify-center group shadow-md hover:shadow-lg transition-all rounded-full bg-purple-600 hover:bg-purple-700">
            Sign In to Workplace
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 pt-6 text-center text-sm text-slate-500">
          Not a member yet? <a href="#" className="text-purple-600 font-medium hover:text-purple-700 transition-colors">Apply for a programme</a>
        </div>
      </div>
    </div>
  );
}
