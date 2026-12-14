import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, Cell } from "recharts";
import { AlertTriangle, TrendingUp, BookOpen, Code, Target } from "lucide-react";
import { Link } from "react-router-dom";

const gapData = [
  { skill: "Java", current: 85, required: 85, gap: 0 },
  { skill: "SQL", current: 55, required: 80, gap: 25 },
  { skill: "Cloud", current: 30, required: 65, gap: 35 },
  { skill: "Spring Boot", current: 40, required: 70, gap: 30 },
  { skill: "Python", current: 72, required: 75, gap: 3 },
  { skill: "Communication", current: 78, required: 80, gap: 2 },
  { skill: "Data Structures", current: 65, required: 80, gap: 15 },
  { skill: "Git", current: 90, required: 85, gap: 0 },
];

const radarData = [
  { subject: "Java", student: 85, industry: 85 },
  { subject: "SQL", student: 55, industry: 80 },
  { subject: "Cloud", student: 30, industry: 65 },
  { subject: "Python", student: 72, industry: 75 },
  { subject: "Communication", student: 78, industry: 80 },
  { subject: "Git", student: 90, industry: 85 },
];

const actions = [
  { title: "Improve SQL Skills", priority: "High", reason: "25-point gap vs. industry requirement", path: "/student/learning", icon: <Code size={16} /> },
  { title: "Complete AWS Cloud Practitioner", priority: "High", reason: "Critical gap for DevOps and cloud roles", path: "/student/learning", icon: <Target size={16} /> },
  { title: "Build a Backend Project with Spring Boot", priority: "Medium", reason: "Hands-on experience bridges theory-practice gap", path: "/student/learning", icon: <Code size={16} /> },
  { title: "Data Structures Deep Dive", priority: "Medium", reason: "15-point gap; required for FAANG-level roles", path: "/student/learning", icon: <BookOpen size={16} /> },
];

export default function SkillGap() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Your Industry Skill Gap</h1>
        <p className="text-gray-500 text-sm mt-1">Comparing your skill levels against current industry requirements for Software Developer roles</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Skills Matched", value: "3 / 8", color: "text-emerald-700 bg-emerald-50", icon: "✓" },
          { label: "High Gap Skills", value: "2", color: "text-red-700 bg-red-50", icon: "⚠" },
          { label: "Medium Gap Skills", value: "2", color: "text-amber-700 bg-amber-50", icon: "△" },
          { label: "Avg. Gap", value: "14 pts", color: "text-blue-700 bg-blue-50", icon: "→" },
        ].map((s) => (
          <div key={s.label} className={`${s.color} rounded-2xl p-4 border`}>
            <div className="text-2xl font-bold font-display">{s.value}</div>
            <div className="text-sm mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-4">Skill Comparison</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={gapData} layout="vertical" margin={{ left: 10 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
              <YAxis dataKey="skill" type="category" tick={{ fontSize: 11 }} width={90} />
              <Tooltip />
              <Legend />
              <Bar dataKey="current" name="Your Level" fill="#1E3A8A" radius={[0, 4, 4, 0]} barSize={12} />
              <Bar dataKey="required" name="Required" fill="#E2E8F0" radius={[0, 4, 4, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-4">Skill Radar</h2>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#64748B" }} />
              <Radar name="Industry" dataKey="industry" stroke="#E2E8F0" fill="#E2E8F0" fillOpacity={0.5} />
              <Radar name="You" dataKey="student" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.3} strokeWidth={2} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-display font-bold text-gray-900">Detailed Gap Analysis</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                <th className="text-left px-5 py-3">Skill</th>
                <th className="text-left px-5 py-3">Your Level</th>
                <th className="text-left px-5 py-3">Required</th>
                <th className="text-left px-5 py-3">Progress</th>
                <th className="text-left px-5 py-3">Gap Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {gapData.map((row) => {
                const gapLevel = row.gap === 0 ? "None" : row.gap > 20 ? "High" : "Medium";
                return (
                  <tr key={row.skill} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-gray-900">{row.skill}</td>
                    <td className="px-5 py-3.5 text-gray-600">{row.current}%</td>
                    <td className="px-5 py-3.5 text-gray-600">{row.required}%</td>
                    <td className="px-5 py-3.5 w-40">
                      <div className="relative h-2 bg-gray-100 rounded-full">
                        <div className="absolute h-full bg-gray-200 rounded-full" style={{ width: `${row.required}%` }} />
                        <div className={`absolute h-full rounded-full ${row.gap === 0 ? "bg-emerald-500" : "bg-blue-700"}`} style={{ width: `${row.current}%` }} />
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${gapLevel === "None" ? "badge-green" : gapLevel === "High" ? "badge-red" : "badge-yellow"}`}>
                        {gapLevel === "None" ? "✓ Met" : `${gapLevel} Gap`}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Actions */}
      <div>
        <h2 className="font-display font-bold text-gray-900 mb-4">Recommended Actions</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {actions.map((a) => (
            <div key={a.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${a.priority === "High" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"}`}>
                {a.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900 text-sm">{a.title}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${a.priority === "High" ? "badge-red" : "badge-yellow"}`}>{a.priority}</span>
                </div>
                <p className="text-gray-500 text-xs mb-3">{a.reason}</p>
                <Link to={a.path} className="text-blue-700 text-xs font-medium hover:underline">Find relevant programs →</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
