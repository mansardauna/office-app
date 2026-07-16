import { Mail, MessageSquare, Video } from "lucide-react";

export default function TeamsPage() {
  const teamMembers = [
    { name: "Sarah Manager", role: "Department Head", dept: "Marketing", online: true },
    { name: "John Doe", role: "Participant", dept: "Marketing", online: true },
    { name: "Jane Smith", role: "Participant", dept: "Marketing", online: false },
    { name: "Alex Wong", role: "Participant", dept: "Marketing", online: true },
    { name: "Emily Chen", role: "Senior Analyst", dept: "Marketing", online: false },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Team</h1>
          <p className="text-slate-500 mt-1">Connect with your colleagues in the Marketing department.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member, i) => (
          <div key={i} className="card flex flex-col items-center text-center p-6">
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xl font-medium">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white dark:border-slate-800 ${member.online ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
            </div>
            <h3 className="font-bold text-lg">{member.name}</h3>
            <p className="text-sm text-slate-500 mb-6">{member.role}</p>
            
            <div className="flex gap-3 w-full">
              <button className="flex-1 btn-secondary text-sm py-2">
                <MessageSquare className="w-4 h-4 mr-2" /> Chat
              </button>
              <button className="flex-1 btn-primary text-sm py-2">
                <Video className="w-4 h-4 mr-2" /> Call
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
