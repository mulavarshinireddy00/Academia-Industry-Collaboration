import { useState } from "react";
import { MapPin, Clock, Calendar, Search, Filter, Bookmark, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const allInternships = [
  { id: 1, company: "Infosys", logo: "IN", role: "Software Development Intern", skills: ["Java", "Spring Boot", "MySQL"], duration: "3 Months", location: "Pune / Remote", deadline: "Sep 2, 2025", match: 91, type: "Remote", industry: "IT Services", stipend: "₹20,000/month" },
  { id: 2, company: "Amazon", logo: "AM", role: "SDE Intern", skills: ["Java", "Data Structures", "System Design"], duration: "6 Months", location: "Hyderabad", deadline: "Sep 10, 2025", match: 88, type: "On-site", industry: "E-commerce", stipend: "₹75,000/month" },
  { id: 3, company: "Razorpay", logo: "RZ", role: "Full-Stack Development Intern", skills: ["React", "Node.js", "PostgreSQL"], duration: "3 Months", location: "Bengaluru", deadline: "Sep 15, 2025", match: 76, type: "Hybrid", industry: "Fintech", stipend: "₹35,000/month" },
  { id: 4, company: "DRDO", logo: "DR", role: "AI/ML Research Intern", skills: ["Python", "Machine Learning", "TensorFlow"], duration: "6 Months", location: "Delhi", deadline: "Sep 20, 2025", match: 72, type: "On-site", industry: "Defence R&D", stipend: "₹15,000/month" },
  { id: 5, company: "Tata Steel", logo: "TS", role: "Data Analytics Intern", skills: ["SQL", "Python", "Power BI"], duration: "4 Months", location: "Jamshedpur", deadline: "Oct 1, 2025", match: 68, type: "On-site", industry: "Manufacturing", stipend: "₹18,000/month" },
  { id: 6, company: "Zepto", logo: "ZP", role: "Backend Engineering Intern", skills: ["Go", "Kafka", "PostgreSQL"], duration: "3 Months", location: "Mumbai / Remote", deadline: "Sep 25, 2025", match: 65, type: "Remote", industry: "Retail Tech", stipend: "₹40,000/month" },
];

const logoColors: Record<string, string> = {
  IN: "bg-blue-900", AM: "bg-amber-700", RZ: "bg-blue-600",
  DR: "bg-green-800", TS: "bg-slate-700", ZP: "bg-purple-700",
};

export default function Internships() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [saved, setSaved] = useState<Set<number>>(new Set());

  const filtered = allInternships.filter((i) => {
    const q = search.toLowerCase();
    const matchSearch = !q || i.role.toLowerCase().includes(q) || i.company.toLowerCase().includes(q) || i.skills.some((s) => s.toLowerCase().includes(q));
    const matchType = typeFilter === "All" || i.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Internship Portal</h1>
        <p className="text-gray-500 text-sm mt-1">Explore and apply for internships matched to your skill profile</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-52">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by role, company, skill..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          {["All", "Remote", "On-site", "Hybrid"].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${typeFilter === t ? "bg-blue-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-gray-500 text-sm">
          <Filter size={14} />
          <span>More Filters</span>
        </div>
      </div>

      <div className="text-sm text-gray-500">{filtered.length} internships found</div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((i) => (
          <div key={i.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col hover:border-blue-200 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${logoColors[i.logo] || "bg-gray-700"} text-white flex items-center justify-center font-bold text-xs flex-shrink-0`}>{i.logo}</div>
                <div>
                  <div className="font-display font-semibold text-gray-900 text-sm leading-tight">{i.role}</div>
                  <div className="text-gray-500 text-xs">{i.company}</div>
                </div>
              </div>
              <button onClick={() => setSaved((s) => { const n = new Set(s); n.has(i.id) ? n.delete(i.id) : n.add(i.id); return n; })}>
                <Bookmark size={16} className={saved.has(i.id) ? "fill-blue-700 text-blue-700" : "text-gray-300 hover:text-gray-500"} />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {i.skills.map((s) => (
                <span key={s} className="badge-blue text-xs px-2 py-0.5 rounded-full">{s}</span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-3">
              <div className="flex items-center gap-1.5"><Clock size={12} /> {i.duration}</div>
              <div className="flex items-center gap-1.5"><MapPin size={12} /> {i.location}</div>
              <div className="flex items-center gap-1.5"><Calendar size={12} /> {i.deadline}</div>
              <div className="text-emerald-700 font-medium">{i.stipend}</div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${i.type === "Remote" ? "badge-cyan" : i.type === "Hybrid" ? "badge-purple" : "badge-blue"}`}>{i.type}</span>
              <span className="text-xs text-gray-400">{i.industry}</span>
            </div>

            <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
              <div className={`flex items-center gap-1.5 text-xs font-semibold ${i.match >= 80 ? "text-emerald-700" : i.match >= 70 ? "text-amber-700" : "text-gray-500"}`}>
                <div className={`w-2 h-2 rounded-full ${i.match >= 80 ? "bg-emerald-500" : i.match >= 70 ? "bg-amber-500" : "bg-gray-400"}`} />
                {i.match}% Skill Match
              </div>
              <div className="flex gap-2">
                <button className="text-xs text-gray-500 hover:text-gray-700 px-3 py-1.5 border border-gray-200 rounded-lg transition-colors flex items-center gap-1">
                  <ExternalLink size={11} /> Details
                </button>
                <Link to="/student/internship-tracking" className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">Apply Now</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
