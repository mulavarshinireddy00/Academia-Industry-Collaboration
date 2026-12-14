import { useState } from "react";
import { BookOpen, Clock, Award, Users, Star, Filter, Search } from "lucide-react";

const programs = [
  { id: 1, title: "Advanced SQL & Database Design", type: "Certification", provider: "Oracle Academy", skills: ["SQL", "Database Design", "Query Optimization"], duration: "8 weeks", cert: true, eligible: true, rating: 4.7, enrolled: 1240, badge: "Industry Cert" },
  { id: 2, title: "AWS Cloud Practitioner Essentials", type: "Training", provider: "Amazon Web Services", skills: ["AWS", "Cloud Computing", "S3", "EC2"], duration: "6 weeks", cert: true, eligible: true, rating: 4.8, enrolled: 3200, badge: "Cloud" },
  { id: 3, title: "Spring Boot & Microservices", type: "Workshop", provider: "Infosys TechHub", skills: ["Java", "Spring Boot", "REST APIs"], duration: "4 weeks", cert: true, eligible: true, rating: 4.5, enrolled: 860, badge: "Workshop" },
  { id: 4, title: "Communication & Leadership for Engineers", type: "FDP", provider: "IIM Ahmedabad (Online)", skills: ["Communication", "Leadership", "Teamwork"], duration: "3 weeks", cert: true, eligible: true, rating: 4.6, enrolled: 2100, badge: "Soft Skills" },
  { id: 5, title: "Data Science with Python", type: "Certification", provider: "NPTEL", skills: ["Python", "ML", "Statistics", "Pandas"], duration: "12 weeks", cert: true, eligible: true, rating: 4.4, enrolled: 5400, badge: "Data Science" },
  { id: 6, title: "Cybersecurity Fundamentals", type: "Training", provider: "EC-Council", skills: ["Network Security", "Ethical Hacking", "OWASP"], duration: "8 weeks", cert: true, eligible: false, rating: 4.6, enrolled: 980, badge: "Security" },
];

const typeColors: Record<string, string> = {
  Certification: "badge-blue",
  Training: "badge-cyan",
  Workshop: "badge-purple",
  FDP: "badge-green",
};

export default function Learning() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [enrolled, setEnrolled] = useState<Set<number>>(new Set());

  const filtered = programs.filter((p) => {
    const q = search.toLowerCase();
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.skills.some((s) => s.toLowerCase().includes(q));
    const matchType = typeFilter === "All" || p.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Learning & Industry Training</h1>
        <p className="text-gray-500 text-sm mt-1">Curated programs from industry partners, NPTEL, and certification bodies</p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-52">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search skills, programs..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {["All", "Certification", "Training", "Workshop", "FDP"].map((t) => (
            <button key={t} onClick={() => setTypeFilter(t)} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${typeFilter === t ? "bg-blue-900 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>{t}</button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen size={18} className="text-violet-700" />
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[p.type] || "badge-blue"}`}>{p.type}</span>
            </div>

            <div className="font-display font-bold text-gray-900 text-sm mb-1 leading-tight">{p.title}</div>
            <div className="text-gray-500 text-xs mb-3">{p.provider}</div>

            <div className="flex flex-wrap gap-1 mb-3">
              {p.skills.slice(0, 3).map((s) => <span key={s} className="text-xs bg-gray-50 border border-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>)}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-3">
              <div className="flex items-center gap-1.5"><Clock size={11} />{p.duration}</div>
              <div className="flex items-center gap-1.5">
                <Star size={11} className="fill-amber-400 text-amber-400" />
                {p.rating} ({p.enrolled.toLocaleString()} enrolled)
              </div>
              {p.cert && <div className="flex items-center gap-1.5 text-emerald-700"><Award size={11} />Certificate Included</div>}
              {!p.eligible && <div className="text-red-500 text-xs">Check eligibility</div>}
            </div>

            <div className="mt-auto pt-3 border-t border-gray-50">
              <button
                onClick={() => setEnrolled((e) => { const n = new Set(e); n.has(p.id) ? n.delete(p.id) : n.add(p.id); return n; })}
                className={`w-full py-2 text-sm font-semibold rounded-xl transition-colors ${enrolled.has(p.id) ? "bg-emerald-600 text-white" : "bg-blue-900 hover:bg-blue-800 text-white"}`}
              >
                {enrolled.has(p.id) ? "✓ Enrolled" : "Enroll Now"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
