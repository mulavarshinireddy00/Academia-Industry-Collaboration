import { CheckCircle, Clock, Award, Star, Code, Users, Brain } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

const technicalSkills = [
  { name: "Java", level: "Advanced", score: 85, verified: true, verifiedBy: "Oracle Cert" },
  { name: "Python", level: "Intermediate", score: 72, verified: true, verifiedBy: "NPTEL" },
  { name: "SQL", level: "Intermediate", score: 55, verified: false, verifiedBy: null },
  { name: "React", level: "Beginner", score: 45, verified: false, verifiedBy: null },
  { name: "Git", level: "Advanced", score: 90, verified: true, verifiedBy: "Assessment" },
  { name: "Spring Boot", level: "Beginner", score: 40, verified: false, verifiedBy: null },
];

const softSkills = [
  { name: "Communication", score: 78, level: "Good" },
  { name: "Teamwork", score: 84, level: "Strong" },
  { name: "Leadership", score: 62, level: "Developing" },
  { name: "Problem Solving", score: 74, level: "Good" },
];

const aptitude = [
  { name: "Logical Reasoning", score: 82 },
  { name: "Quantitative Ability", score: 76 },
  { name: "Verbal Ability", score: 70 },
];

const radarData = technicalSkills.map((s) => ({ subject: s.name, value: s.score }));

const levelColor: Record<string, string> = {
  Advanced: "badge-green",
  Intermediate: "badge-blue",
  Beginner: "badge-yellow",
  Strong: "badge-green",
  Good: "badge-blue",
  Developing: "badge-yellow",
};

export default function SkillProfile() {
  const overall = Math.round(technicalSkills.reduce((a, s) => a + s.score, 0) / technicalSkills.length);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Skill Profile</h1>
        <p className="text-gray-500 text-sm mt-1">AI-generated from your assessments, certifications and projects</p>
      </div>

      {/* Summary banner */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-5 text-white grid md:grid-cols-4 gap-4 items-center">
        <div className="md:col-span-2">
          <div className="font-display text-3xl font-bold">{overall}<span className="text-lg text-blue-200">/100</span></div>
          <div className="text-blue-200 text-sm">Overall Skill Score</div>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">Software Developer</span>
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">Data Analyst</span>
          </div>
        </div>
        {[
          { label: "Verified Skills", value: "3" },
          { label: "Certifications", value: "2" },
          { label: "Assessment Date", value: "Aug 22, 2025" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-2xl font-bold">{s.value}</div>
            <div className="text-blue-200 text-xs">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Technical Skills */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2"><Code size={16} className="text-blue-700" /> Technical Skills</h2>
            <div className="space-y-4">
              {technicalSkills.map((s) => (
                <div key={s.name} className="flex items-center gap-4">
                  <div className="w-28 flex-shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium text-gray-900">{s.name}</span>
                      {s.verified && <CheckCircle size={12} className="text-emerald-500" />}
                    </div>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${levelColor[s.level]}`}>{s.level}</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-100 rounded-full h-2">
                      <div className="bg-blue-700 h-2 rounded-full transition-all" style={{ width: `${s.score}%` }} />
                    </div>
                  </div>
                  <span className="font-mono text-xs text-gray-600 w-8 text-right">{s.score}%</span>
                  {s.verified ? (
                    <span className="text-xs text-emerald-600 w-20 flex-shrink-0 hidden md:block">{s.verifiedBy}</span>
                  ) : (
                    <button className="text-xs text-blue-600 hover:underline w-20 flex-shrink-0 hidden md:block">Get Verified</button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2"><Users size={16} className="text-violet-700" /> Soft Skills</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {softSkills.map((s) => (
                <div key={s.name} className="p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{s.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${levelColor[s.level]}`}>{s.level}</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div className="bg-violet-600 h-2 rounded-full" style={{ width: `${s.score}%` }} />
                  </div>
                  <div className="text-right text-xs text-gray-400 mt-1">{s.score}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Aptitude */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2"><Brain size={16} className="text-emerald-700" /> Aptitude Score</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {aptitude.map((a) => (
                <div key={a.name} className="text-center p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <div className="font-display text-2xl font-bold text-emerald-700">{a.score}</div>
                  <div className="text-emerald-600 text-xs mt-1">{a.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Skill Radar</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#64748B" }} />
                <Radar name="Skills" dataKey="value" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3 flex items-center gap-2"><Award size={14} className="text-amber-600" /> Certifications</h3>
            <div className="space-y-2.5">
              {[
                { name: "Oracle Java SE 11", issuer: "Oracle", status: "Verified" },
                { name: "Google Data Analytics", issuer: "Google / Coursera", status: "Verified" },
              ].map((c) => (
                <div key={c.name} className="flex items-center gap-2.5 p-2.5 bg-amber-50 rounded-lg border border-amber-100">
                  <Award size={14} className="text-amber-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-gray-900 truncate">{c.name}</div>
                    <div className="text-xs text-gray-500">{c.issuer}</div>
                  </div>
                  <CheckCircle size={12} className="text-emerald-500 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
            <div className="text-blue-900 font-semibold text-sm mb-2">Improve Your Profile</div>
            <div className="space-y-1.5">
              {["Take SQL Certification", "Add Cloud Skills", "Upload Project Report"].map((a) => (
                <div key={a} className="flex items-center gap-2 text-xs text-blue-800">
                  <Clock size={11} className="text-blue-500" /> {a}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
