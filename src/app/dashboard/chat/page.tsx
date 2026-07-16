import { Search, Plus, Hash, Video, Phone, MoreHorizontal, Send } from "lucide-react";

export default function ChatPage() {
  return (
    <div className="flex h-[calc(100vh-8rem)] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm animate-fade-in text-slate-900 dark:text-slate-50">
      
      {/* Sidebar: Channels & Chats */}
      <div className="w-72 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50 dark:bg-slate-900/50">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h2 className="font-bold text-lg">Teams & Channels</h2>
          <button className="p-1 text-slate-500 hover:text-purple-600"><Plus className="w-5 h-5" /></button>
        </div>
        
        <div className="p-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Filter..." className="w-full pl-9 pr-3 py-1.5 text-sm rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-purple-500" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Mock Team: Marketing */}
          <div className="mb-4">
            <div className="px-4 py-2 flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
              Marketing Dept
            </div>
            <div className="space-y-0.5">
              <button className="w-full flex items-center px-6 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                <Hash className="w-4 h-4 mr-2 opacity-70" /> General
              </button>
              <button className="w-full flex items-center px-6 py-2 text-sm font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-l-2 border-purple-600">
                <Hash className="w-4 h-4 mr-2" /> Q3 Campaign
              </button>
              <button className="w-full flex items-center px-6 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                <Hash className="w-4 h-4 mr-2 opacity-70" /> Design Assets
              </button>
            </div>
          </div>
          
          {/* Mock Direct Messages */}
          <div>
            <div className="px-4 py-2 flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
              Direct Messages
            </div>
            <div className="space-y-0.5">
              {[
                { name: "Sarah Manager", status: "online" },
                { name: "Alex Wong", status: "offline" }
              ].map((user, i) => (
                <button key={i} className="w-full flex items-center px-6 py-2 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                  <div className="relative mr-3">
                    <div className="w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center text-[10px] font-medium">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900 ${user.status === 'online' ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
                  </div>
                  <span className="text-sm truncate">{user.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div className="h-16 px-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-lg flex items-center"><Hash className="w-5 h-5 mr-1" /> Q3 Campaign</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-purple-600 transition-colors"><Video className="w-5 h-5" /></button>
            <button className="p-2 text-slate-400 hover:text-purple-600 transition-colors"><Phone className="w-5 h-5" /></button>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex-shrink-0 flex items-center justify-center font-medium">SM</div>
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-bold text-sm">Sarah Manager</span>
                <span className="text-xs text-slate-500">10:45 AM</span>
              </div>
              <p className="text-sm">Hi team! Just a reminder that the draft for the Q3 campaign is due by 4 PM today. Please upload it to the SharePoint folder.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex-shrink-0 flex items-center justify-center font-medium">JD</div>
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-bold text-sm">John Doe (You)</span>
                <span className="text-xs text-slate-500">11:02 AM</span>
              </div>
              <p className="text-sm bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg rounded-tl-none border border-purple-100 dark:border-purple-900/30">
                I'm finalizing the competitor analysis slides right now. I'll have them uploaded in an hour. 👍
              </p>
            </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 flex-shrink-0">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2 focus-within:ring-2 focus-within:ring-purple-500 flex items-end shadow-sm">
            <textarea 
              placeholder="Type a new message..." 
              className="w-full bg-transparent p-2 text-sm focus:outline-none resize-none"
              rows={2}
            ></textarea>
            <button className="p-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors m-1 flex-shrink-0">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
