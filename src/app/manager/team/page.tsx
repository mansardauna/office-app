"use client";

import { useState } from "react";
import { Users, Search, MoreHorizontal, Plus, X, Mail } from "lucide-react";

export default function ManagerTeamPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const team = [
    { name: "John Doe", role: "Participant", status: "Active", progress: "85%" },
    { name: "Jane Smith", role: "Participant", status: "Active", progress: "92%" },
    { name: "Alex Wong", role: "Participant", status: "On Leave", progress: "45%" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2"><Users className="w-8 h-8 text-purple-600" /> My Team</h1>
          <p className="text-slate-500 mt-1">Manage your direct reports and participants.</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" /> Add Team Member
        </button>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 border-y border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Programme Progress</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {team.map((member, i) => (
                <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="px-4 py-3 font-medium">{member.name}</td>
                  <td className="px-4 py-3 text-slate-500">{member.role}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full">
                        <div className="h-full bg-purple-500 rounded-full" style={{width: member.progress}}></div>
                      </div>
                      <span className="text-xs text-slate-500">{member.progress}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${member.status === 'Active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'}`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-purple-600 transition-colors"><Mail className="w-4 h-4" /></button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="card w-full max-w-md animate-fade-in text-slate-900 dark:text-slate-50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Invite Team Member</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input type="email" placeholder="colleague@org.com" className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Role in Team</label>
                <select className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-slate-50">
                  <option className="text-slate-900">Participant</option>
                  <option className="text-slate-900">Co-Manager</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Send Invite</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
