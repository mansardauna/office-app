"use client";

import { useState } from "react";
import AppLayout, { NavItem } from "@/components/AppLayout";
import { User, Bell, Shield, Blocks, CreditCard, LayoutDashboard, Settings } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Profile");

  const tabs = [
    { name: "Profile", icon: <User className="w-4 h-4 mr-2" /> },
    { name: "Account", icon: <Shield className="w-4 h-4 mr-2" /> },
    { name: "Notifications", icon: <Bell className="w-4 h-4 mr-2" /> },
    { name: "Integrations", icon: <Blocks className="w-4 h-4 mr-2" /> },
    { name: "Billing", icon: <CreditCard className="w-4 h-4 mr-2" /> },
  ];

  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Back to Dashboard", href: "/dashboard", active: false },
  ];

  return (
    <AppLayout navItems={navItems}>
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your platform preferences and account details.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Settings Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`w-full flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.name ? 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  {tab.icon} {tab.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Settings Content */}
          <div className="flex-1 card min-h-[400px]">
            {activeTab === "Profile" && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold mb-4">Profile Information</h2>
                <div className="flex items-center gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                  <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-2xl font-medium">
                    JD
                  </div>
                  <div>
                    <button className="btn-secondary text-sm mb-2">Change Avatar</button>
                    <p className="text-xs text-slate-500">JPG, GIF or PNG. Max size of 800K</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">First Name</label>
                    <input type="text" defaultValue="John" className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Last Name</label>
                    <input type="text" defaultValue="Doe" className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bio</label>
                  <textarea rows={4} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 resize-none"></textarea>
                </div>
                <div className="pt-4">
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === "Integrations" && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold mb-4">Connected Tools</h2>
                <p className="text-sm text-slate-500 mb-6">Connect your workplace tools to sync projects and tasks automatically.</p>
                
                <div className="space-y-4">
                  {[
                    { name: "Microsoft Teams", desc: "Sync chat and meetings", connected: true },
                    { name: "GitHub", desc: "Link repositories and commits", connected: false },
                    { name: "Jira", desc: "Two-way task synchronization", connected: true },
                  ].map((tool, i) => (
                    <div key={i} className="flex justify-between items-center p-4 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900/50">
                      <div>
                        <h4 className="font-bold text-sm">{tool.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{tool.desc}</p>
                      </div>
                      <button className={`text-xs px-3 py-1.5 rounded font-medium transition-colors ${tool.connected ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-300' : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 hover:bg-purple-200'}`}>
                        {tool.connected ? "Disconnect" : "Connect"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Other tabs can be mocked similarly or left blank for MVP */}
            {["Account", "Notifications", "Billing"].includes(activeTab) && (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-slate-500 animate-fade-in">
                <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800">
                  <Settings className="w-8 h-8 opacity-50" />
                </div>
                <p>This settings pane is locked in the prototype.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
