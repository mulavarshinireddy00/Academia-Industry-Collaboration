import { Link } from "react-router-dom";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { Target, TrendingUp, Briefcase, BookOpen, ArrowRight, AlertTriangle, CheckCircle, Clock, Star, MapPin, Calendar } from "lucide-react";

const radarData = [
  { subject: "Java", A: 85, fullMark: 100 },
  { subject: "SQL", A: 55, fullMark: 100 },
  { subject: "Python", A: 72, fullMark: 100 },
  { subject: "Web Dev", A: 68, fullMark: 100 },
  { subject: "Cloud", A: 30, fullMark: 100 },
  { subject: "Communication", A: 78, fullMark: 100 },
];

const careerPaths = [
  { title: "Software Developer", match: 92, skills: ["Java ✓", "SQL ✓", "Git ✓"], salary: "₹8–18 LPA", openings: 324 },
  { title: "Data Analyst", match: 84, skills: ["Python ✓", "SQL ✓", "Excel ✓"], salary: "₹6–14 LPA", openings: 218 },
  { title: "Cloud Engineer", match: 68, skills: ["AWS ⚠", "Linux ✓", "Docker ⚠"], salary: "₹10–20 LPA", openings: 156 },
];

const internships = [
  { company: "Wipro", role: "Backend Development Intern", skills: ["Java", "Spring Boot", "MySQL"], match: 91, duration: "3 Months", deadline: "Aug 30", location: "Bengaluru / Remote", logo: "W" },
  { company: "Amazon", role: "SDE Intern", skills: ["Java", "Data Structures", "OOP"], match: 88, duration: "6 Months", deadline: "Sep 5", location: "Hyderabad", logo: "A" },
  { company: "Razorpay", role: "Full-Stack Intern", skills: ["React", "Node.js", "SQL"], match: 76, duration: "3 Months", deadline: "Sep 12", location: "Remote", logo: "R" },
];

const gapItems = [
  { skill: "SQL", current: 55, required: 80, gap: "Medium" },
  { skill: "Cloud (AWS)", current: 30, required: 60, gap: "High" },
  { skill: "Spring Boot", current: 40, required: 70, gap: "High" },
];

const learningRecs = [
  { title: "Advanced SQL & Database Design", type: "Certification", provider: "Oracle Academy", duration: "8 weeks", badge: "Industry Cert" },
  { title: "AWS Cloud Practitioner", type: "Training", provider: "Amazon Web Services", duration: "6 weeks", badge: "Cloud" },
  { title: "Spring Boot Masterclass", type: "Workshop", provider: "Infosys TechHub", duration: "4 weeks", badge: "Workshop" },
];

export default function StudentDashboard() {
  const readiness = 78;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Welcome back, Arjun 👋</h1>
          <p className="text-gray-500 text-sm mt-1">IIT Delhi · CSE · 2026 · Last assessment: 3 days ago</p>
        </div>
        <Link to="/student/assessment" className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors inline-flex items-center gap-2">
          <Target size={16} />
          Update Assessment
        </Link>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Placement Readiness", value: `${readiness}%`, icon: <TrendingUp size={18} />, color: "text-blue-700 bg-blue-50", trend: "+4% this month" },
          { label: "Skill Score", value: "72/100", icon: <Star size={18} />, color: "text-emerald-700 bg-emerald-50", trend: "Good" },
          { label: "Applications", value: "5 Active", icon: <Briefcase size={18} />, color: "text-amber-700 bg-amber-50", trend: "2 shortlisted" },
          { label: "Courses Active", value: "3", icon: <BookOpen size={18} />, color: "text-violet-700 bg-violet-50", trend: "1 completing soon" },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <div className={`w-9 h-9 rounded-xl ${kpi.color} flex items-center justify-center mb-3`}>{kpi.icon}</div>
            <div className="font-display text-xl font-bold text-gray-900">{kpi.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{kpi.label}</div>
            <div className="text-xs text-gray-400 mt-1">{kpi.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Skill Radar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-gray-900">Skill Profile</h2>
            <Link to="/student/profile" className="text-blue-600 text-xs font-medium hover:underline">Full Profile →</Link>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#64748B" }} />
              <Radar name="Skills" dataKey="A" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {[
              { label: "Technical", tags: ["Java", "Python", "SQL"] },
              { label: "Soft Skills", tags: ["Communication", "Teamwork"] },
            ].map((g) => (
              <div key={g.label}>
                <div className="text-xs text-gray-400 mb-1.5">{g.label}</div>
                <div className="flex flex-wrap gap-1">
                  {g.tags.map((t) => (
                    <span key={t} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Readiness */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-4">Career Readiness</h2>

          <div className="flex items-center justify-center mb-4">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1E3A8A" strokeWidth="2.5"
                  strokeDasharray={`${readiness} ${100 - readiness}`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold text-gray-900">{readiness}%</span>
                <span className="text-xs text-gray-400">Ready</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {[
              { label: "Technical Skills", pct: 82 },
              { label: "Communication", pct: 78 },
              { label: "Problem Solving", pct: 74 },
              { label: "Domain Knowledge", pct: 68 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600">{item.label}</span>
                  <span className="text-gray-900 font-medium">{item.pct}%</span>
                </div>
                <div className="bg-gray-100 rounded-full h-1.5">
                  <div className="bg-blue-700 h-1.5 rounded-full" style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Gaps */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-gray-900">Skill Gaps</h2>
            <Link to="/student/skill-gap" className="text-blue-600 text-xs font-medium hover:underline">Full Analysis →</Link>
          </div>
          <div className="space-y-4">
            {gapItems.map((item) => (
              <div key={item.skill}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-700">{item.skill}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.gap === "High" ? "badge-red" : "badge-yellow"}`}>{item.gap} Gap</span>
                </div>
                <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="absolute h-full bg-blue-200 rounded-full" style={{ width: `${item.required}%` }} />
                  <div className="absolute h-full bg-blue-700 rounded-full" style={{ width: `${item.current}%` }} />
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Current: {item.current}%</span>
                  <span>Required: {item.required}%</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/student/skill-gap" className="mt-4 flex items-center gap-2 text-sm text-blue-700 font-medium hover:underline">
            <AlertTriangle size={14} />
            View recommended actions
          </Link>
        </div>
      </div>

      {/* Career Paths */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-gray-900">Recommended Career Paths</h2>
          <Link to="/student/career" className="text-blue-600 text-sm hover:underline">Full Guidance →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {careerPaths.map((cp) => (
            <div key={cp.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:border-blue-200 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="font-display font-bold text-gray-900">{cp.title}</div>
                <div className={`text-sm font-bold ${cp.match >= 85 ? "text-emerald-600" : cp.match >= 70 ? "text-amber-600" : "text-red-500"}`}>{cp.match}% match</div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {cp.skills.map((s) => (
                  <span key={s} className="text-xs bg-gray-50 border border-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-50">
                <span>{cp.salary}</span>
                <span>{cp.openings} openings</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Internships */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-gray-900">Matched Internships</h2>
          <Link to="/student/internships" className="text-blue-600 text-sm hover:underline">Browse All →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {internships.map((i) => (
            <div key={i.role} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">{i.logo}</div>
                <div>
                  <div className="font-display font-semibold text-gray-900 text-sm leading-tight">{i.role}</div>
                  <div className="text-gray-500 text-xs">{i.company}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {i.skills.map((s) => (
                  <span key={s} className="badge-blue text-xs px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
              <div className="mt-auto space-y-1.5 text-xs text-gray-500">
                <div className="flex items-center gap-1.5"><Clock size={12} /> {i.duration}</div>
                <div className="flex items-center gap-1.5"><MapPin size={12} /> {i.location}</div>
                <div className="flex items-center gap-1.5"><Calendar size={12} /> Apply by {i.deadline}</div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                <span className="text-emerald-700 text-xs font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">{i.match}% match</span>
                <Link to="/student/internships" className="bg-blue-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-blue-800 transition-colors">Apply Now</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Recommendations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-gray-900">Recommended Learning</h2>
          <Link to="/student/learning" className="text-blue-600 text-sm hover:underline">Browse All →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {learningRecs.map((lr) => (
            <div key={lr.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
              <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen size={18} className="text-violet-700" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-sm leading-tight">{lr.title}</div>
                <div className="text-gray-500 text-xs mt-0.5">{lr.provider} · {lr.duration}</div>
                <span className="inline-block mt-2 badge-purple text-xs px-2 py-0.5 rounded-full">{lr.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
