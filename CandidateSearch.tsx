import { useState } from "react";
import { Search, Filter, CheckCircle, AlertTriangle, Star, Bookmark, ExternalLink } from "lucide-react";

const candidates = [
  { name: "Arjun Sharma", college: "IIT Delhi", dept: "CSE", year: "2026", match: 94, skills: { Java: true, SQL: true, Git: true, "Spring Boot": true, Cloud: false }, projects: 3, certs: 2, internships: 1, readiness: 78, saved: false },
  { name: "Meera Krishnan", college: "NIT Trichy", dept: "CS", year: "2025", match: 89, skills: { Python: true, ML: true, SQL: true, "Power BI": false, "Deep Learning": false }, projects: 4, certs: 3, internships: 2, readiness: 85, saved: false },
  { name: "Rahul Gupta", college: "BITS Pilani", dept: "CS", year: "2026", match: 87, skills: { Java: true, SQL: true, "Data Structures": true, "System Design": false, AWS: false }, projects: 5, certs: 2, internships: 1, readiness: 80, saved: false },
  { name: "Anika Patel", college: "VTU Belgaum", dept: "ECE", year: "2026", match: 74, skills: { Java: true, "C++": true, DSA: false, Python: false }, projects: 2, certs: 1, internships: 0, readiness: 65, saved: false },
  { name: "Siddharth Iyer", college: "IIIT Hyderabad", dept: "CSE", year: "2026", match: 91, skills: { React: true, "Node.js": true, SQL: true, "System Design": true, AWS: false }, projects: 6, certs: 3, internships: 2, readiness: 88, saved: false },
  { name: "Priya Nair", college: "PSG Tech", dept: "IT", year: "2025", match: 82, skills: { Python: true, ML: true, SQL: true, Cloud: false }, projects: 3, certs: 4, internships: 1, readiness: 76, saved: false },
];

export default function CandidateSearch() {
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [minMatch, setMinMatch] = useState(0);

  const filtered = candidates.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.college.toLowerCase().includes(q) || Object.keys(c.skills).some((s) => s.toLowerCase().includes(q));
    return matchSearch && c.match >= minMatch;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Candidate Discovery</h1>
        <p className="text-gray-500 text-sm mt-1">AI-ranked candidates matched to your defined skill requirements</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-52">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, skills, college..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Min Match:</span>
          {[0, 70, 80, 90].map((v) => (
            <button key={v} onClick={() => setMinMatch(v)} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${minMatch === v ? "bg-emerald-800 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {v === 0 ? "All" : `${v}%+`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-gray-500 text-sm cursor-pointer hover:text-gray-700">
          <Filter size={14} /> More Filters
        </div>
      </div>

      <div className="text-sm text-gray-500">{filtered.length} candidates found</div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => {
          const isSaved = saved.has(c.name);
          const skillEntries = Object.entries(c.skills);
          return (
            <div key={c.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:border-emerald-200 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-display font-bold text-gray-900 text-sm">{c.name}</div>
                    <div className="text-gray-500 text-xs">{c.college} · {c.dept} · {c.year}</div>
                  </div>
                </div>
                <button onClick={() => setSaved((s) => { const n = new Set(s); isSaved ? n.delete(c.name) : n.add(c.name); return n; })}>
                  <Bookmark size={15} className={isSaved ? "fill-emerald-700 text-emerald-700" : "text-gray-300 hover:text-gray-500"} />
                </button>
              </div>

              {/* Match bar */}
              <div className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-500">Skill Compatibility</span>
                  <span className={`text-sm font-bold ${c.match >= 85 ? "text-emerald-600" : c.match >= 75 ? "text-amber-600" : "text-gray-500"}`}>{c.match}%</span>
                </div>
                <div className="bg-gray-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${c.match >= 85 ? "bg-emerald-500" : c.match >= 75 ? "bg-amber-500" : "bg-gray-400"}`} style={{ width: `${c.match}%` }} />
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {skillEntries.map(([skill, has]) => (
                  <span key={skill} className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${has ? "badge-green" : "text-gray-400 bg-gray-50"}`}>
                    {has ? <CheckCircle size={9} /> : <AlertTriangle size={9} />}
                    {skill}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 text-center py-2 border-y border-gray-50 mb-3">
                {[
                  { v: c.projects, l: "Projects" },
                  { v: c.certs, l: "Certs" },
                  { v: c.internships, l: "Internships" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-bold text-gray-900 text-sm">{s.v}</div>
                    <div className="text-xs text-gray-400">{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 text-xs font-medium border border-gray-200 py-2 rounded-xl text-gray-600 hover:border-gray-300 transition-colors flex items-center justify-center gap-1">
                  <ExternalLink size={11} /> View Profile
                </button>
                <button className="flex-1 text-xs font-semibold bg-emerald-800 hover:bg-emerald-700 text-white py-2 rounded-xl transition-colors">
                  Shortlist
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
