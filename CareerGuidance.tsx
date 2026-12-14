import { useState } from "react";
import { ArrowRight, CheckCircle, AlertTriangle, Zap, TrendingUp, BookOpen } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";

const careers = [
  {
    id: "swe",
    title: "Software Developer",
    match: 92,
    demand: "Very High",
    avgSalary: "₹12–35 LPA",
    openings: 324,
    requiredSkills: ["Java", "Data Structures", "System Design", "SQL", "Git"],
    currentSkills: ["Java ✓", "Data Structures ✓", "SQL △", "Git ✓"],
    gaps: ["System Design — needs improvement", "Microservices — recommended"],
    learning: ["System Design by Alex Xu", "Spring Boot Microservices Course", "AWS Cloud Practitioner"],
    radar: [
      { subject: "Java", you: 85, required: 85 },
      { subject: "SQL", you: 55, required: 80 },
      { subject: "DSA", you: 65, required: 80 },
      { subject: "System Design", you: 40, required: 75 },
      { subject: "Git", you: 90, required: 80 },
    ],
  },
  {
    id: "da",
    title: "Data Analyst",
    match: 84,
    demand: "High",
    avgSalary: "₹7–20 LPA",
    openings: 218,
    requiredSkills: ["SQL", "Python", "Excel", "Power BI", "Statistics"],
    currentSkills: ["SQL △", "Python ✓", "Statistics △"],
    gaps: ["Power BI — not in profile", "Advanced SQL — medium gap"],
    learning: ["Advanced SQL Certification", "Power BI for Analysts", "Statistics for Data Science"],
    radar: [
      { subject: "Python", you: 72, required: 75 },
      { subject: "SQL", you: 55, required: 85 },
      { subject: "Excel", you: 50, required: 70 },
      { subject: "Power BI", you: 10, required: 60 },
      { subject: "Statistics", you: 60, required: 75 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Engineer",
    match: 68,
    demand: "High",
    avgSalary: "₹12–28 LPA",
    openings: 156,
    requiredSkills: ["AWS/Azure", "Linux", "Docker", "Kubernetes", "Python"],
    currentSkills: ["Python ✓", "Linux △"],
    gaps: ["AWS — major gap", "Docker/Kubernetes — not in profile", "Networking basics needed"],
    learning: ["AWS Solutions Architect", "Docker & Kubernetes for Beginners", "Linux Administration"],
    radar: [
      { subject: "AWS", you: 30, required: 80 },
      { subject: "Linux", you: 50, required: 70 },
      { subject: "Docker", you: 10, required: 65 },
      { subject: "Python", you: 72, required: 70 },
      { subject: "Networking", you: 35, required: 60 },
    ],
  },
];

export default function CareerGuidance() {
  const [active, setActive] = useState(careers[0]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
          <Zap size={18} className="text-blue-700" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">AI Career Guidance</h1>
          <p className="text-gray-500 text-sm mt-0.5">Based on your skill profile, interests, assessment results and industry demand</p>
        </div>
      </div>

      {/* Career selector */}
      <div className="flex flex-wrap gap-3">
        {careers.map((c) => (
          <button
            key={c.id}
            onClick={() => setActive(c)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${active.id === c.id ? "border-blue-600 bg-blue-50" : "border-gray-100 bg-white hover:border-gray-200"}`}
          >
            <div className="text-left">
              <div className={`font-semibold text-sm ${active.id === c.id ? "text-blue-900" : "text-gray-900"}`}>{c.title}</div>
              <div className={`text-xs mt-0.5 font-bold ${c.match >= 85 ? "text-emerald-600" : c.match >= 70 ? "text-amber-600" : "text-red-500"}`}>{c.match}% match</div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Detail pane */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h2 className="font-display text-xl font-bold text-gray-900">{active.title}</h2>
                <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                  <span className="badge-blue text-xs px-3 py-1 rounded-full">Demand: {active.demand}</span>
                  <span className="text-gray-500 text-sm">{active.avgSalary}</span>
                  <span className="text-gray-500 text-sm">{active.openings} open roles</span>
                </div>
              </div>
              <div className={`text-2xl font-bold font-display ${active.match >= 85 ? "text-emerald-600" : active.match >= 70 ? "text-amber-600" : "text-red-500"}`}>
                {active.match}%
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Required Skills</div>
                <div className="flex flex-wrap gap-1.5">
                  {active.requiredSkills.map((s) => <span key={s} className="badge-blue text-xs px-2.5 py-1 rounded-full">{s}</span>)}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Your Skills</div>
                <div className="space-y-1">
                  {active.currentSkills.map((s) => (
                    <div key={s} className={`text-xs flex items-center gap-1.5 ${s.includes("✓") ? "text-emerald-700" : "text-amber-700"}`}>
                      {s.includes("✓") ? <CheckCircle size={11} /> : <AlertTriangle size={11} />}
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 p-4 bg-amber-50 border border-amber-100 rounded-xl">
              <div className="font-semibold text-amber-900 text-sm mb-2">Skill Gaps to Address</div>
              <div className="space-y-1">
                {active.gaps.map((g) => (
                  <div key={g} className="flex items-center gap-2 text-xs text-amber-800">
                    <AlertTriangle size={11} className="text-amber-500" /> {g}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <div className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <BookOpen size={14} className="text-blue-700" /> Recommended Learning
              </div>
              <div className="space-y-2">
                {active.learning.map((l) => (
                  <Link to="/student/learning" key={l} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors group">
                    <span className="text-sm text-gray-700 group-hover:text-blue-800">{l}</span>
                    <ArrowRight size={13} className="text-gray-400 group-hover:text-blue-600" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <Link to="/student/internships" className="flex-1 bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold py-2.5 rounded-xl text-center transition-colors">
                Browse {active.title} Internships
              </Link>
              <Link to="/student/jobs" className="flex-1 border border-gray-200 hover:border-gray-300 text-gray-700 text-sm font-medium py-2.5 rounded-xl text-center transition-colors">
                Browse Jobs
              </Link>
            </div>
          </div>
        </div>

        {/* Radar + demand */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Your Fit vs. Required</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={active.radar}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#64748B" }} />
                <Radar name="Required" dataKey="required" stroke="#E2E8F0" fill="#E2E8F0" fillOpacity={0.5} />
                <Radar name="You" dataKey="you" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.3} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3 flex items-center gap-2">
              <TrendingUp size={15} className="text-blue-700" /> Market Demand
            </h3>
            <div className="space-y-3">
              {careers.map((c) => (
                <div key={c.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">{c.title}</span>
                    <span className="text-gray-500">{c.openings} openings</span>
                  </div>
                  <div className="bg-gray-100 rounded-full h-1.5">
                    <div className="bg-blue-700 h-1.5 rounded-full" style={{ width: `${(c.openings / 400) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
