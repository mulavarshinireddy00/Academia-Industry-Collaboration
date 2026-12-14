import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle, BarChart3, Briefcase, Users, Building2,
  Award, BookOpen, Target, TrendingUp, Globe, Zap, Shield,
  ChevronRight, Star, GraduationCap, Microscope, Lightbulb,
  Play, ArrowUpRight
} from "lucide-react";

const stats = [
  { value: "2.4L+", label: "Students Connected" },
  { value: "1,850+", label: "Industry Partners" },
  { value: "45,000+", label: "Internship Opportunities" },
  { value: "28,000+", label: "Job Opportunities" },
  { value: "6,200+", label: "Faculty Programs" },
  { value: "3,100+", label: "Collaborative Projects" },
];

const steps = [
  { num: "01", label: "Assess Skills", desc: "Complete AI-powered skill assessments across technical, soft skills, and aptitude." },
  { num: "02", label: "Identify Skill Gaps", desc: "Compare your profile against live industry requirements and discover gaps." },
  { num: "03", label: "Learn & Upskill", desc: "Access curated training, certifications, FDPs, and industry-recognized programs." },
  { num: "04", label: "Connect with Industry", desc: "Engage with industry mentors, live projects, workshops, and guest lectures." },
  { num: "05", label: "Internship / Training", desc: "Apply to skill-matched internships and track your progress end-to-end." },
  { num: "06", label: "Placement", desc: "Receive AI-matched job opportunities aligned to your verified skill profile." },
  { num: "07", label: "Continuous Growth", desc: "Get ongoing feedback, portfolio updates, and evolving career recommendations." },
];

const modules = [
  { icon: <Target size={22} />, label: "Skill Development", desc: "Assessments, gap analysis, learning pathways and verified certifications.", color: "bg-blue-50 text-blue-700 border-blue-100" },
  { icon: <Briefcase size={22} />, label: "Internships", desc: "AI-matched internship discovery, applications and end-to-end tracking.", color: "bg-cyan-50 text-cyan-700 border-cyan-100" },
  { icon: <Building2 size={22} />, label: "Placements", desc: "Smart job matching, application management and placement analytics.", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  { icon: <GraduationCap size={22} />, label: "Faculty Opportunities", desc: "FDPs, industrial training, consultancy, research and guest lectures.", color: "bg-violet-50 text-violet-700 border-violet-100" },
  { icon: <Globe size={22} />, label: "Industry Collaboration", desc: "Live projects, innovation challenges, research partnerships and mentorship.", color: "bg-amber-50 text-amber-700 border-amber-100" },
  { icon: <BarChart3 size={22} />, label: "Analytics", desc: "Real-time skill demand trends, placement outcomes and gap intelligence.", color: "bg-rose-50 text-rose-700 border-rose-100" },
];

const roles = [
  { role: "Student", icon: <Users size={20} />, desc: "Assess skills, find internships, track placements and build a verified portfolio.", path: "/auth/student", color: "from-blue-600 to-blue-800" },
  { role: "Academician", icon: <GraduationCap size={20} />, desc: "Discover FDPs, industry internships, consultancy and research collaborations.", path: "/auth/academician", color: "from-violet-600 to-violet-800" },
  { role: "Industry", icon: <Building2 size={20} />, desc: "Post internships and jobs, discover talent, collaborate with academia.", path: "/auth/industry", color: "from-emerald-600 to-emerald-800" },
  { role: "Institution", icon: <BarChart3 size={20} />, desc: "Monitor student progress, skill gaps, placements and industry partnerships.", path: "/auth/institution", color: "from-amber-600 to-amber-800" },
];

const partners = [
  "Infosys", "Wipro", "TCS", "HCL Technologies", "Tech Mahindra",
  "Cognizant", "Accenture", "IBM India", "Bosch", "Siemens"
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white font-['Inter']">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center">
              <span className="text-white text-xs font-bold font-display">AC</span>
            </div>
            <span className="font-bold text-gray-900 font-display text-lg">AcademiaConnect</span>
          </div>
          <div className="hidden md:flex items-center gap-6 ml-6 text-sm text-gray-600">
            <a href="#how" className="hover:text-gray-900 transition-colors">How It Works</a>
            <a href="#modules" className="hover:text-gray-900 transition-colors">Modules</a>
            <a href="#roles" className="hover:text-gray-900 transition-colors">Who It's For</a>
            <a href="#stats" className="hover:text-gray-900 transition-colors">Impact</a>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/auth" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">Sign In</Link>
            <Link to="/auth" className="bg-blue-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-[#0F172A] to-[#0F172A]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-900/50 border border-blue-700/50 rounded-full px-3 py-1.5 text-sm text-cyan-400 font-medium mb-6">
                <Zap size={14} />
                <span>SIH 2026 — Problem Statement 26044</span>
              </div>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                Bridging Academia and Industry to Build{" "}
                <span className="text-cyan-400">Future-Ready Talent</span>
              </h1>
              <p className="text-lg text-blue-100/80 leading-relaxed mb-8 max-w-xl">
                A unified platform for skill mapping, industry collaboration, internships, faculty opportunities, and placement — connecting students, academicians, industries and institutions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/auth" className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                  Get Started <ArrowRight size={18} />
                </Link>
                <a href="#modules" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-3 rounded-xl transition-colors border border-white/10">
                  <Play size={16} />
                  Explore Opportunities
                </a>
              </div>
            </div>

            {/* Ecosystem visual */}
            <div className="relative">
              <div className="relative flex flex-col items-center gap-3">
                {/* Portal center */}
                <div className="w-48 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/30 z-10">
                  <span className="text-white font-bold font-display text-sm text-center leading-tight">Academia–Industry<br/>Portal</span>
                </div>

                {/* Connectors */}
                <div className="grid grid-cols-2 gap-4 w-full">
                  {[
                    { label: "Students", icon: <Users size={20} />, sub: "2.4L+ connected", color: "bg-blue-800/60 border-blue-600/40" },
                    { label: "Academia", icon: <GraduationCap size={20} />, sub: "850+ institutions", color: "bg-violet-800/60 border-violet-600/40" },
                    { label: "Industry", icon: <Building2 size={20} />, sub: "1,850+ partners", color: "bg-emerald-800/60 border-emerald-600/40" },
                    { label: "Institutions", icon: <Award size={20} />, sub: "National coverage", color: "bg-amber-800/60 border-amber-600/40" },
                  ].map((item) => (
                    <div key={item.label} className={`border rounded-xl p-3 ${item.color} backdrop-blur flex items-center gap-3`}>
                      <div className="text-white/80">{item.icon}</div>
                      <div>
                        <div className="text-white font-semibold text-sm">{item.label}</div>
                        <div className="text-white/60 text-xs">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Flow labels */}
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  {["Skill Mapping", "Internships", "Placements", "Research", "FDPs"].map((tag) => (
                    <span key={tag} className="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-full border border-white/10">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="bg-blue-900 py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl lg:text-3xl font-bold font-display text-white">{s.value}</div>
              <div className="text-blue-200 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why AcademiaConnect */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">The Core Problem</span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3 mb-5">
                Why AcademiaConnect?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                There is a persistent, measurable gap between what academic institutions teach and what industries actually need. Students graduate with theoretical knowledge but lack the industry-aligned skills demanded by employers.
              </p>
              <div className="space-y-4">
                {[
                  "No centralized platform connecting all four stakeholders",
                  "Skill gap identification happens too late — at placement time",
                  "Faculty disconnected from real industry developments",
                  "Institutions lack real-time industry demand intelligence",
                  "Internship discovery is fragmented and unstructured",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
                <div className="text-red-700 font-semibold font-display mb-3">Academic Skills</div>
                <div className="flex flex-wrap gap-2">
                  {["Theory-heavy", "Semester-based", "Textbook-aligned", "Assessment-focused"].map((tag) => (
                    <span key={tag} className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <div className="flex items-center gap-3 text-gray-400">
                  <div className="h-px w-16 bg-gray-200" />
                  <ArrowRight size={20} />
                  <span className="text-sm font-medium text-gray-500">Gap to bridge</span>
                  <ArrowRight size={20} />
                  <div className="h-px w-16 bg-gray-200" />
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                <div className="text-blue-700 font-semibold font-display mb-3">Industry Requirements</div>
                <div className="flex flex-wrap gap-2">
                  {["Practical skills", "Cross-functional", "Tool proficiency", "Problem-solving"].map((tag) => (
                    <span key={tag} className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 text-center">
                <div className="text-emerald-700 font-bold font-display text-lg">AcademiaConnect closes this gap</div>
                <div className="text-emerald-600 text-sm mt-1">intelligently, continuously, at national scale</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Process</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3">How It Works</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">A continuous lifecycle that transforms raw academic talent into industry-ready professionals.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.num} className={`relative bg-white rounded-2xl p-6 border border-gray-100 ${i < 3 ? "lg:col-span-1" : ""}`}>
                <div className="text-4xl font-bold font-display text-blue-50 mb-3">{step.num}</div>
                <div className="font-display font-bold text-gray-900 mb-2">{step.label}</div>
                <div className="text-gray-500 text-sm leading-relaxed">{step.desc}</div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ChevronRight size={20} className="text-blue-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Modules */}
      <section id="modules" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Platform Modules</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3">Everything in One Platform</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod) => (
              <div key={mod.label} className={`border rounded-2xl p-6 ${mod.color} transition-transform hover:-translate-y-0.5`}>
                <div className="mb-4">{mod.icon}</div>
                <div className="font-display font-bold text-lg mb-2">{mod.label}</div>
                <div className="text-sm leading-relaxed opacity-80">{mod.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section id="roles" className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">User Roles</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mt-3">Built for Every Stakeholder</h2>
            <p className="text-blue-200/70 mt-3">Four distinct, purpose-built experiences within one unified platform.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((r) => (
              <Link key={r.role} to={r.path} className="group block">
                <div className={`bg-gradient-to-br ${r.color} rounded-2xl p-6 h-full transition-transform group-hover:-translate-y-1`}>
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white mb-4">{r.icon}</div>
                  <div className="font-display font-bold text-white text-lg mb-2">{r.role}</div>
                  <div className="text-white/70 text-sm leading-relaxed mb-4">{r.desc}</div>
                  <div className="flex items-center gap-1 text-white/80 text-sm font-medium group-hover:text-white transition-colors">
                    <span>Enter Portal</span>
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Layer highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full px-3 py-1.5 text-cyan-400 text-sm font-medium mb-5">
                <Zap size={14} />
                Intelligent Skill Mapping Engine
              </div>
              <h2 className="font-display text-3xl font-bold text-white mb-4">
                AI-Powered Skill Intelligence at the Core
              </h2>
              <p className="text-blue-100/80 leading-relaxed mb-6">
                Not just a portal — an intelligent system that continuously analyses student skill profiles against live industry requirements, and drives personalized learning, matching and placement outcomes.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {["Skill Profiling", "Gap Identification", "Career Recommendations", "Opportunity Matching", "Candidate Shortlisting", "Demand Forecasting"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-blue-200">
                    <CheckCircle size={14} className="text-cyan-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: "Student / Industry Data", arrow: true },
                { label: "Intelligent Skill Mapping Engine", highlight: true, arrow: true },
                { label: "Skill ↔ Requirement Matching", arrow: true },
                { label: "Recommendations & Matching", arrow: true },
                { label: "Learning → Internship → Placement", arrow: false },
              ].map((step) => (
                <div key={step.label} className="text-center">
                  <div className={`rounded-xl px-4 py-3 text-sm font-medium ${step.highlight ? "bg-cyan-500 text-white font-semibold" : "bg-white/10 text-blue-100"}`}>
                    {step.label}
                  </div>
                  {step.arrow && <div className="text-blue-500 text-lg leading-none py-0.5">↓</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners ticker */}
      <section className="py-10 bg-[#F8FAFC] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs text-gray-400 uppercase tracking-widest mb-6">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {partners.map((p) => (
              <span key={p} className="text-gray-400 font-medium text-sm hover:text-gray-600 transition-colors">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Ready to bridge the gap?
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Join the national platform that's building India's industry-ready talent ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth" className="inline-flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors">
              Create Account <ArrowRight size={18} />
            </Link>
            <Link to="/auth/industry" className="inline-flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-300 text-gray-700 font-medium px-8 py-3.5 rounded-xl transition-colors">
              Partner as Industry
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-800 flex items-center justify-center">
              <span className="text-white text-xs font-bold font-display">AC</span>
            </div>
            <span className="text-white font-bold font-display">AcademiaConnect</span>
          </div>
          <div className="text-blue-400/60 text-xs text-center">
            SIH 2026 — Problem Statement 26044 | Academia–Industry Collaboration Portal
          </div>
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-blue-400/60" />
            <span className="text-blue-400/60 text-xs">Secure &amp; Verified Platform</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
