import { Upload, FileText, CheckCircle, Clock, XCircle, Download, Trash2 } from "lucide-react";

const documents = [
  { name: "Resume_Arjun_Sharma_2025.pdf", type: "Resume", size: "342 KB", uploaded: "Aug 10, 2025", status: "Verified", statusIcon: "✓" },
  { name: "Oracle_Java_Certificate.pdf", type: "Certification", size: "128 KB", uploaded: "Jun 15, 2025", status: "Verified", statusIcon: "✓" },
  { name: "Google_Data_Analytics_Cert.pdf", type: "Certification", size: "215 KB", uploaded: "Apr 22, 2025", status: "Verified", statusIcon: "✓" },
  { name: "Internship_Offer_Infosys.pdf", type: "Internship Document", size: "98 KB", uploaded: "Aug 5, 2025", status: "Verified", statusIcon: "✓" },
  { name: "SIH_2024_Certificate.pdf", type: "Achievement", size: "445 KB", uploaded: "Sep 1, 2024", status: "Pending", statusIcon: "⏳" },
  { name: "Academic_Transcript_Sem6.pdf", type: "Academic Record", size: "780 KB", uploaded: "Jul 30, 2025", status: "Pending", statusIcon: "⏳" },
  { name: "Library_Management_Project_Report.pdf", type: "Project Document", size: "1.2 MB", uploaded: "Jul 15, 2025", status: "Verified", statusIcon: "✓" },
];

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  Verified: { color: "badge-green", icon: <CheckCircle size={13} className="text-emerald-600" /> },
  Pending: { color: "badge-yellow", icon: <Clock size={13} className="text-amber-600" /> },
  Rejected: { color: "badge-red", icon: <XCircle size={13} className="text-red-600" /> },
};

const typeColors: Record<string, string> = {
  Resume: "bg-blue-50 text-blue-700",
  Certification: "bg-amber-50 text-amber-700",
  "Internship Document": "bg-emerald-50 text-emerald-700",
  Achievement: "bg-violet-50 text-violet-700",
  "Academic Record": "bg-gray-100 text-gray-600",
  "Project Document": "bg-cyan-50 text-cyan-700",
};

export default function Documents() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Document Center</h1>
          <p className="text-gray-500 text-sm mt-1">Securely manage and verify your academic and professional documents</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
          <Upload size={15} /> Upload Document
        </button>
      </div>

      {/* Upload zone */}
      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-blue-300 transition-colors cursor-pointer bg-gray-50">
        <Upload size={28} className="mx-auto text-gray-300 mb-3" />
        <div className="text-sm font-medium text-gray-700 mb-1">Drag & drop documents here</div>
        <div className="text-xs text-gray-400">PDF, JPG, PNG — Max 10MB per file</div>
        <div className="flex flex-wrap justify-center gap-2 mt-3">
          {["Resume", "Certification", "Academic Record", "Project Report", "Achievement"].map((t) => (
            <span key={t} className="text-xs bg-white border border-gray-200 text-gray-500 px-2 py-0.5 rounded-full">{t}</span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Documents", value: documents.length, icon: <FileText size={16} />, color: "bg-blue-50 text-blue-700" },
          { label: "Verified", value: documents.filter((d) => d.status === "Verified").length, icon: <CheckCircle size={16} />, color: "bg-emerald-50 text-emerald-700" },
          { label: "Pending Review", value: documents.filter((d) => d.status === "Pending").length, icon: <Clock size={16} />, color: "bg-amber-50 text-amber-700" },
        ].map((s) => (
          <div key={s.label} className={`${s.color} border rounded-xl p-4 flex items-center gap-3`}>
            {s.icon}
            <div>
              <div className="font-display font-bold text-lg">{s.value}</div>
              <div className="text-xs">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Document list */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-display font-bold text-gray-900">My Documents</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {documents.map((doc) => {
            const s = statusConfig[doc.status];
            return (
              <div key={doc.name} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-gray-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{doc.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{doc.size} · Uploaded {doc.uploaded}</div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full flex-shrink-0 ${typeColors[doc.type] || "bg-gray-100 text-gray-600"}`}>{doc.type}</span>
                <div className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${s.color}`}>
                  {s.icon} {doc.status}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100">
                    <Download size={15} />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
