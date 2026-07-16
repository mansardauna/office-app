import { Award, Download, ExternalLink } from "lucide-react";

export default function CertificatesPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Certificates</h1>
          <p className="text-slate-500 mt-1">View and download your earned credentials.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Advanced Excel Modeling", date: "Oct 12, 2026", id: "CERT-9824X" },
          { title: "Conflict Resolution", date: "Sep 05, 2026", id: "CERT-4412A" },
          { title: "Jira Agile Workflows", date: "Aug 22, 2026", id: "CERT-1109B" },
        ].map((cert, i) => (
          <div key={i} className="card p-0 overflow-hidden group">
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 p-8 flex justify-center items-center relative border-b border-slate-200 dark:border-slate-700">
              <Award className="w-20 h-20 text-purple-600 dark:text-purple-400 opacity-90 drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute top-4 right-4 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold tracking-widest text-slate-500">
                VERIFIED
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-1">{cert.title}</h3>
              <p className="text-sm text-slate-500 mb-6">Issued on {cert.date}</p>
              
              <div className="flex gap-2 w-full">
                <button className="flex-1 btn-secondary text-xs py-2 px-0 flex justify-center">
                  <Download className="w-3.5 h-3.5 mr-1.5" /> PDF
                </button>
                <button className="flex-1 btn-secondary text-xs py-2 px-0 flex justify-center">
                  <ExternalLink className="w-3.5 h-3.5 mr-1.5" /> Link
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
