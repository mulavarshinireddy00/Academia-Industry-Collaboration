import { useState } from "react";
import { MapPin, Search, CheckCircle, AlertTriangle, Bookmark } from "lucide-react";

const jobs = [
  { id: 1, company: "Google India", logo: "G", role: "Software Engineer II", location: "Hyderabad", salary: "₹25–40 LPA", skills: ["Java", "Data Structures", "System Design"], eligibility: "B.Tech CS/IT · 2025/2026", deadline: "Sep 5, 2025", match: 88, matchReason: ["Java matches requirement", "Data Structures matches requirement", "2026 batch eligible"], gaps: ["System Design — improve recommended", "Distributed Systems — preferred"] },
  { id: 2, company: "Microsoft", logo: "MS", role: "Software Development Engineer", location: "Bengaluru", salary: "₹20–35 LPA", skills: ["C++/Java", "Algorithms", "OOP"], eligibility: "B.Tech · CGPA ≥ 7.5", deadline: "Sep 12, 2025", match: 82, matchReason: ["Java alternative accepted", "Strong algorithms profile", "CGPA criteria met"], gaps: ["C++ proficiency recommended"] },
  { id: 3, company: "PhonePe", logo: "PP", role: "Backend Engineer", location: "Bengaluru", salary: "₹16–28 LPA", skills: ["Java", "Spring Boot", "Microservices"], eligibility: "B.Tech · Any Branch", deadline: "Sep 20, 2025", match: 74, matchReason: ["Java matches requirement", "Spring Boot knowledge adequate"], gaps: ["Microservices — build projects recommended", "Docker/Kubernetes — cloud gap applies"] },
  { id: 4, company: "Deloitte India", logo: "DL", role: "Analyst — Technology Consulting", location: "Mumbai", salary: "₹8–14 LPA", skills: ["SQL", "Communication", "Problem Solving"], eligibility: "B.Tech / BCA / MCA · 2026", deadline: "Sep 25, 2025", match: 68, matchReason: ["Communication skills strong", "Problem solving assessed"], gaps: ["SQL — medium gap", "Excel/Power BI — not in profile"] },
];

const logoColors: Record<string, string> = { G: "bg-red-600", MS: "bg-blue-600", PP: "bg-indigo-700", DL: "bg-green-700" };

export default function Jobs() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(jobs[0]);

  const filtered = jobs.filter((j) => {
    const q = search.toLowerCase();
    return !q || j.role.toLowerCase().includes(q) || j.company.toLowerCase().includes(q);
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Placement Portal</h1>
        <p className="text-gray-500 text-sm mt-1">AI-matched job opportunities for your skill profile and batch year</p>
      </div>

      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search companies, roles..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        {/* Left list */}
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((job) => (
            <button key={job.id} onClick={() => setSelected(job)} className={`w-full text-left bg-white rounded-2xl border shadow-sm p-4 transition-all ${selected.id === job.id ? "border-blue-500 ring-1 ring-blue-500/20" : "border-gray-100 hover:border-gray-200"}`}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-9 h-9 rounded-xl ${logoColors[job.logo] || "bg-gray-700"} text-white flex items-center justify-center font-bold text-xs flex-shrink-0`}>{job.logo}</div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{job.role}</div>
                  <div className="text-gray-500 text-xs">{job.company}</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500 flex items-center gap-1"><MapPin size={10} />{job.location}</span>
                <span className={`font-semibold ${job.match >= 80 ? "text-emerald-600" : job.match >= 70 ? "text-amber-600" : "text-gray-500"}`}>{job.match}% match</span>
              </div>
            </button>
          ))}
        </div>

        {/* Right detail */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit sticky top-20">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${logoColors[selected.logo] || "bg-gray-700"} text-white flex items-center justify-center font-bold flex-shrink-0`}>{selected.logo}</div>
              <div>
                <h2 className="font-display font-bold text-gray-900 text-lg">{selected.role}</h2>
                <div className="text-gray-500 text-sm">{selected.company} · {selected.location}</div>
              </div>
            </div>
            <Bookmark size={20} className="text-gray-300 hover:text-blue-600 cursor-pointer transition-colors" />
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs text-gray-400 mb-0.5">Package</div>
              <div className="text-sm font-bold text-gray-900">{selected.salary}</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs text-gray-400 mb-0.5">Deadline</div>
              <div className="text-sm font-bold text-gray-900">{selected.deadline}</div>
            </div>
            <div className={`rounded-xl p-3 ${selected.match >= 80 ? "bg-emerald-50" : "bg-amber-50"}`}>
              <div className={`text-xs mb-0.5 ${selected.match >= 80 ? "text-emerald-600" : "text-amber-600"}`}>Skill Match</div>
              <div className={`text-sm font-bold ${selected.match >= 80 ? "text-emerald-700" : "text-amber-700"}`}>{selected.match}%</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Required Skills</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.skills.map((s) => <span key={s} className="badge-blue text-xs px-2.5 py-1 rounded-full">{s}</span>)}
            </div>
          </div>

          <div className="mb-4">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Eligibility</div>
            <div className="text-sm text-gray-700">{selected.eligibility}</div>
          </div>

          {/* Why this matches */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-4">
            <div className="font-semibold text-blue-900 text-sm mb-2">Why this job matches you</div>
            <div className="space-y-1.5">
              {selected.matchReason.map((r) => (
                <div key={r} className="flex items-center gap-2 text-sm text-blue-800">
                  <CheckCircle size={13} className="text-emerald-500 flex-shrink-0" />
                  <span>{r}</span>
                </div>
              ))}
              {selected.gaps.map((g) => (
                <div key={g} className="flex items-center gap-2 text-sm text-amber-700">
                  <AlertTriangle size={13} className="text-amber-500 flex-shrink-0" />
                  <span>{g}</span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors">
            Apply for this Role
          </button>
        </div>
      </div>
    </div>
  );
}
