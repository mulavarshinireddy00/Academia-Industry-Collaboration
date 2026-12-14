import { ExternalLink, Download, Share2, CheckCircle, Star, Award, Briefcase, BookOpen, Code, Target } from "lucide-react";

const skills = [
  { name: "Java", level: "Advanced", verified: true, score: 85 },
  { name: "Python", level: "Intermediate", verified: true, score: 72 },
  { name: "SQL", level: "Intermediate", verified: false, score: 55 },
  { name: "React", level: "Beginner", verified: false, score: 45 },
  { name: "Git", level: "Advanced", verified: true, score: 90 },
];

const certs = [
  { name: "Oracle Java SE 11 Certification", issuer: "Oracle", date: "Jun 2025", verified: true },
  { name: "Google Data Analytics Certificate", issuer: "Google / Coursera", date: "Apr 2025", verified: true },
  { name: "AWS Cloud Practitioner — In Progress", issuer: "Amazon Web Services", date: "Expected Oct 2025", verified: false },
];

const projects = [
  { name: "Library Management System", desc: "Full-stack web app built with Spring Boot and React. Deployed on AWS EC2.", tech: ["Java", "Spring Boot", "React", "MySQL"], github: "#", stars: 12 },
  { name: "Crime Pattern Analyzer", desc: "ML model to predict crime hotspots using historical data and geospatial analysis.", tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"], github: "#", stars: 8 },
  { name: "Smart Attendance System", desc: "Face recognition based attendance system using OpenCV and Flask.", tech: ["Python", "OpenCV", "Flask", "SQLite"], github: "#", stars: 21 },
];

const internshipExp = [
  { role: "Software Development Intern", company: "Infosys Limited", period: "Aug–Nov 2025", desc: "Building authentication and user management modules in Java/Spring Boot. Mentored by senior engineer.", status: "Active" },
];

const achievements = [
  { label: "Smart India Hackathon 2024 — Finalist", type: "Hackathon" },
  { label: "ACM ICPC 2024 — College Rank 3", type: "Competition" },
  { label: "University Merit Scholarship — 2023, 2024", type: "Academic" },
];

export default function Portfolio() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header actions */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="font-display text-2xl font-bold text-gray-900">Digital Portfolio</h1>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 border border-gray-200 text-gray-600 text-sm font-medium px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors">
            <Share2 size={15} /> Share Portfolio
          </button>
          <button className="flex items-center gap-2 bg-blue-900 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-800 transition-colors">
            <Download size={15} /> Download PDF
          </button>
        </div>
      </div>

      {/* Profile card */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold font-display flex-shrink-0">AS</div>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="font-display text-2xl font-bold">Arjun Sharma</h2>
            <span className="bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 text-xs px-3 py-1 rounded-full font-medium">Placement Ready</span>
          </div>
          <div className="text-blue-200 mt-1">Computer Science & Engineering · IIT Delhi · Class of 2026</div>
          <div className="flex flex-wrap gap-2 mt-3">
            {["Software Development", "Data Analytics", "Cloud Engineering"].map((i) => (
              <span key={i} className="bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full">{i}</span>
            ))}
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold font-display">78%</div>
          <div className="text-blue-200 text-sm">Placement Readiness</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Verified Skills */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award size={16} className="text-blue-700" /> Verified Skills
          </h2>
          <div className="space-y-3">
            {skills.map((s) => (
              <div key={s.name} className="flex items-center gap-3">
                <div className="w-32 flex-shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-gray-900">{s.name}</span>
                    {s.verified && <CheckCircle size={12} className="text-emerald-500" />}
                  </div>
                  <div className="text-xs text-gray-400">{s.level}</div>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-700 h-2 rounded-full" style={{ width: `${s.score}%` }} />
                  </div>
                </div>
                <span className="text-xs font-mono text-gray-600 w-8 text-right">{s.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award size={16} className="text-amber-600" /> Certifications
          </h2>
          <div className="space-y-3">
            {certs.map((c) => (
              <div key={c.name} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${c.verified ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-500"}`}>
                  <Award size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 leading-tight">{c.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{c.issuer} · {c.date}</div>
                </div>
                {c.verified && <span className="badge-green text-xs px-2 py-0.5 rounded-full flex-shrink-0">Verified</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
          <BookOpen size={16} className="text-violet-700" /> Projects
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div key={p.name} className="border border-gray-100 rounded-xl p-4 hover:border-blue-200 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="font-semibold text-gray-900 text-sm">{p.name}</div>
                <a href={p.github} className="text-gray-400 hover:text-gray-600 transition-colors"><Code size={14} /></a>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed mb-3">{p.desc}</p>
              <div className="flex flex-wrap gap-1 mb-2">
                {p.tech.map((t) => <span key={t} className="badge-blue text-xs px-1.5 py-0.5 rounded">{t}</span>)}
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-600">
                <Star size={11} className="fill-amber-400 text-amber-400" />
                <span>{p.stars} stars</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Internship Experience + Achievements */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase size={16} className="text-blue-700" /> Internship Experience
          </h2>
          {internshipExp.map((e) => (
            <div key={e.role} className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="flex items-start justify-between mb-1">
                <div className="font-semibold text-blue-900">{e.role}</div>
                <span className="badge-cyan text-xs px-2 py-0.5 rounded-full">{e.status}</span>
              </div>
              <div className="text-blue-700 text-xs font-medium mb-2">{e.company} · {e.period}</div>
              <p className="text-blue-800 text-sm leading-relaxed">{e.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Star size={16} className="text-amber-600" /> Achievements
          </h2>
          <div className="space-y-2.5">
            {achievements.map((a) => (
              <div key={a.label} className="flex items-center gap-3 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                <Star size={14} className="text-amber-600 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">{a.label}</div>
                </div>
                <span className="text-xs text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">{a.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
