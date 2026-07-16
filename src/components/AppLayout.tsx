"use client";

import Link from "next/link";
import { Building2, Settings, LogOut, Bell, Search, Menu, X, ChevronRight } from "lucide-react";
import React, { useState } from "react";

export type NavItem = {
  icon: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
};

interface AppLayoutProps {
  children: React.ReactNode;
  navItems: NavItem[];
  userInitials?: string;
}

export default function AppLayout({ children, navItems, userInitials = "JD" }: AppLayoutProps) {
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden text-slate-900 dark:text-slate-50">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden animate-fade-in" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 md:relative border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col transition-all duration-300 ${sidebarExpanded ? 'w-64' : 'w-20'} ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
          <Link href="/" className={`flex items-center gap-2 group overflow-hidden ${!sidebarExpanded && 'justify-center w-full'}`}>
            <div className="bg-purple-600 p-1.5 rounded-lg shrink-0">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            {sidebarExpanded && <span className="font-bold text-lg tracking-tight whitespace-nowrap">Yfeey office</span>}
          </Link>
          {sidebarExpanded && (
            <button onClick={() => setSidebarExpanded(false)} className="hidden md:block p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          )}
          <button onClick={() => setMobileMenuOpen(false)} className="md:hidden p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-4">
          {!sidebarExpanded && (
            <button onClick={() => setSidebarExpanded(true)} className="w-full flex justify-center mb-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
              <Menu className="w-5 h-5 text-slate-500" />
            </button>
          )}
          
          {sidebarExpanded && (
            <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Menu
            </div>
          )}
          
          <nav className="space-y-2 mt-2">
            {navItems.map((item, i) => (
              <Link 
                key={i} 
                href={item.href} 
                onClick={() => setMobileMenuOpen(false)}
                title={!sidebarExpanded ? item.label : ""}
                className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${!sidebarExpanded ? 'justify-center' : 'gap-3'} ${item.active ? 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <div className="shrink-0">{item.icon}</div>
                {sidebarExpanded && <span className="truncate">{item.label}</span>}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-200 dark:border-slate-800">
          <nav className="space-y-2">
            <Link 
              href="/settings" 
              title={!sidebarExpanded ? "Settings" : ""}
              className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${!sidebarExpanded ? 'justify-center' : 'gap-3'} text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800`}
            >
              <Settings className="w-5 h-5 shrink-0" />
              {sidebarExpanded && <span>Settings</span>}
            </Link>
            <Link 
              href="/login" 
              title={!sidebarExpanded ? "Sign Out" : ""}
              className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${!sidebarExpanded ? 'justify-center' : 'gap-3'} text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10`}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              {sidebarExpanded && <span>Sign Out</span>}
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="md:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            {/* Interactive Search */}
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search workplace..." 
                className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-purple-500 focus:bg-white dark:focus:bg-slate-700 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              />
              {/* Search Dropdown */}
              {searchFocused && (
                <div className="absolute top-12 left-0 w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden animate-fade-in-up">
                  <div className="p-2">
                    <div className="text-xs font-semibold text-slate-500 px-3 py-2">People</div>
                    <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold">SM</div>
                      <span className="text-sm">Sarah Manager</span>
                    </button>
                    <div className="text-xs font-semibold text-slate-500 px-3 py-2 mt-2">Projects</div>
                    <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      <Search className="w-4 h-4 text-slate-400" />
                      <span className="text-sm">Q3 Marketing Campaign</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Interactive Notifications */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
              </button>
              
              {notificationsOpen && (
                <div className="absolute top-12 right-0 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden animate-fade-in-up">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <h3 className="font-bold">Notifications</h3>
                    <button className="text-xs text-purple-600 font-medium">Mark all as read</button>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-96 overflow-y-auto">
                    {[
                      { title: "Review completed", desc: "Sarah approved your draft.", time: "10m ago", unread: true },
                      { title: "Meeting starting", desc: "Daily Standup begins in 5 mins.", time: "1h ago", unread: true },
                      { title: "Task assigned", desc: "You have been assigned to 'Update Jira'.", time: "2h ago", unread: false }
                    ].map((notif, i) => (
                      <div key={i} className={`p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors ${notif.unread ? 'bg-purple-50/50 dark:bg-purple-900/10' : ''}`}>
                        <div className="flex justify-between items-start mb-1">
                          <h4 className={`text-sm ${notif.unread ? 'font-bold text-slate-900 dark:text-white' : 'font-medium text-slate-700 dark:text-slate-300'}`}>{notif.title}</h4>
                          {notif.unread && <span className="w-2 h-2 bg-purple-600 rounded-full mt-1"></span>}
                        </div>
                        <p className="text-xs text-slate-500 mb-1">{notif.desc}</p>
                        <p className="text-xs text-slate-400">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-slate-200 dark:border-slate-700 text-center">
                    <button className="text-sm text-slate-500 font-medium hover:text-purple-600 transition-colors">View all notifications</button>
                  </div>
                </div>
              )}
            </div>

            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-medium text-sm shadow-sm ring-2 ring-white dark:ring-slate-800 cursor-pointer">
              {userInitials}
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
