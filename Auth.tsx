import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Upload, CheckCircle, Users, GraduationCap, Building2, BarChart3 } from "lucide-react";

const roles = [
  { id: "student", label: "Student", icon: <Users size={22} />, desc: "Access skill assessments, internships & placement", color: "border-blue-500 bg-blue-50 text-blue-700" },
  { id: "academician", label: "Academician", icon: <GraduationCap size={22} />, desc: "Explore FDPs, research & industrial collaboration", color: "border-violet-500 bg-violet-50 text-violet-700" },
  { id: "industry", label: "Industry", icon: <Building2 size={22} />, desc: "Post opportunities and discover talent", color: "border-emerald-500 bg-emerald-50 text-emerald-700" },
  { id: "institution", label: "Institution", icon: <BarChart3 size={22} />, desc: "Monitor outcomes and manage partnerships", color: "border-amber-500 bg-amber-50 text-amber-700" },
];

const studentFields = [
  { id: "name", label: "Full Name", type: "text", placeholder: "Arjun Sharma" },
  { id: "email", label: "Email Address", type: "email", placeholder: "arjun@iitd.ac.in" },
  { id: "institution", label: "Institution", type: "text", placeholder: "IIT Delhi" },
  { id: "department", label: "Department", type: "text", placeholder: "Computer Science & Engineering" },
  { id: "year", label: "Graduation Year", type: "select", options: ["2025", "2026", "2027", "2028"] },
  { id: "skills", label: "Key Skills (comma separated)", type: "text", placeholder: "Java, Python, SQL, React" },
];

const academicianFields = [
  { id: "name", label: "Full Name", type: "text", placeholder: "Dr. Priya Menon" },
  { id: "email", label: "Institutional Email", type: "email", placeholder: "priya@bits-pilani.ac.in" },
  { id: "institution", label: "Institution / University", type: "text", placeholder: "BITS Pilani" },
  { id: "department", label: "Department", type: "text", placeholder: "Department of Computer Science" },
  { id: "designation", label: "Designation", type: "text", placeholder: "Associate Professor" },
  { id: "expertise", label: "Research / Expertise Areas", type: "text", placeholder: "Machine Learning, Cloud Computing" },
];

const industryFields = [
  { id: "company", label: "Company Name", type: "text", placeholder: "Infosys Limited" },
  { id: "type", label: "Industry Type", type: "select", options: ["IT Services", "Manufacturing", "Finance", "Healthcare", "Telecom", "Automotive", "Energy", "Other"] },
  { id: "email", label: "Company Email", type: "email", placeholder: "hr@infosys.com" },
  { id: "website", label: "Website", type: "url", placeholder: "https://infosys.com" },
  { id: "size", label: "Company Size", type: "select", options: ["1-50", "51-200", "201-1000", "1001-10000", "10000+"] },
];

const institutionFields = [
  { id: "name", label: "Institution Name", type: "text", placeholder: "Visvesvaraya Technological University" },
  { id: "type", label: "Institution Type", type: "select", options: ["University", "Autonomous College", "Affiliated College", "IIT/NIT/IIIT", "Private University"] },
  { id: "email", label: "Official Email", type: "email", placeholder: "admin@vtu.ac.in" },
  { id: "location", label: "State / Location", type: "text", placeholder: "Karnataka" },
  { id: "affiliation", label: "Regulatory Body", type: "text", placeholder: "UGC / AICTE" },
];

const fieldMap: Record<string, typeof studentFields> = {
  student: studentFields,
  academician: academicianFields,
  industry: industryFields,
  institution: institutionFields,
};

const destinationMap: Record<string, string> = {
  student: "/student",
  academician: "/academician",
  industry: "/industry",
  institution: "/institution",
};

export default function Auth() {
  const { role: paramRole } = useParams<{ role?: string }>();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [selectedRole, setSelectedRole] = useState(paramRole || "student");
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState(1);

  const fields = fieldMap[selectedRole] || studentFields;
  const dest = destinationMap[selectedRole] || "/student";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "register" && step === 1) { setStep(2); return; }
    navigate(dest);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-[440px] bg-[#0F172A] p-10 relative overflow-hidden flex-shrink-0">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative">
          <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 rounded-lg bg-blue-800 flex items-center justify-center">
              <span className="text-white text-xs font-bold font-display">AC</span>
            </div>
            <span className="text-white font-bold font-display text-lg">AcademiaConnect</span>
          </Link>

          <div className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-4">SIH 2026 — PS 26044</div>
          <h2 className="font-display text-3xl font-bold text-white leading-tight mb-4">
            Your gateway to India's skill intelligence ecosystem
          </h2>
          <p className="text-blue-200/70 leading-relaxed">
            Connecting students, academicians, industries and institutions through intelligent skill mapping and collaboration.
          </p>

          <div className="mt-10 space-y-4">
            {[
              "AI-powered skill gap identification",
              "Verified digital portfolios",
              "Industry-aligned career guidance",
              "Nationwide internship & placement network",
              "Faculty development & research opportunities",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <CheckCircle size={16} className="text-cyan-400 flex-shrink-0" />
                <span className="text-blue-100/80 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-6 transition-colors">
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            {/* Mode toggle */}
            <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
              {(["login", "register"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setStep(1); }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all capitalize ${mode === m ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                >
                  {m === "login" ? "Sign In" : "Register"}
                </button>
              ))}
            </div>

            {/* Role selector */}
            {mode === "register" && step === 1 && (
              <>
                <h3 className="font-display font-bold text-gray-900 mb-1">Select your role</h3>
                <p className="text-gray-500 text-sm mb-4">Your role determines the features available to you.</p>
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {roles.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRole(r.id)}
                      className={`border-2 rounded-xl p-3 text-left transition-all ${selectedRole === r.id ? r.color + " border-current" : "border-gray-100 hover:border-gray-200"}`}
                    >
                      <div className={`mb-1.5 ${selectedRole === r.id ? "" : "text-gray-400"}`}>{r.icon}</div>
                      <div className={`text-sm font-semibold ${selectedRole === r.id ? "" : "text-gray-700"}`}>{r.label}</div>
                      <div className={`text-xs mt-0.5 leading-snug ${selectedRole === r.id ? "opacity-70" : "text-gray-400"}`}>{r.desc}</div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Login form */}
            {mode === "login" && (
              <>
                <div className="mb-4">
                  <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Signing in as</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {roles.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => setSelectedRole(r.id)}
                        className={`py-1.5 text-xs font-medium rounded-lg transition-all ${selectedRole === r.id ? "bg-blue-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                    <input className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
                    <div className="relative">
                      <input type={showPass ? "text" : "password"} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10" placeholder="••••••••" />
                      <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2.5 rounded-xl transition-colors">
                    Sign In as {roles.find((r) => r.id === selectedRole)?.label}
                  </button>
                </form>
              </>
            )}

            {/* Register form step 2 */}
            {mode === "register" && step === 2 && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-gray-900">
                    {roles.find((r) => r.id === selectedRole)?.label} Registration
                  </h3>
                  <button onClick={() => setStep(1)} className="text-gray-400 hover:text-gray-600 text-xs">← Back</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-3">
                  {fields.map((field) => (
                    <div key={field.id}>
                      <label className="text-xs font-medium text-gray-600 mb-1 block">{field.label}</label>
                      {field.type === "select" ? (
                        <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                          {field.options?.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input type={field.type} placeholder={field.placeholder} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      )}
                    </div>
                  ))}

                  {selectedRole === "student" && (
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-blue-300 transition-colors">
                      <Upload size={18} className="mx-auto text-gray-400 mb-1" />
                      <div className="text-xs text-gray-500">Upload Resume (PDF)</div>
                    </div>
                  )}
                  {selectedRole === "industry" && (
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-emerald-300 transition-colors">
                      <Upload size={18} className="mx-auto text-gray-400 mb-1" />
                      <div className="text-xs text-gray-500">Upload Verification Documents</div>
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Password</label>
                    <input type="password" placeholder="Create a strong password" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>

                  <button type="submit" className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2.5 rounded-xl transition-colors mt-2">
                    Create Account
                  </button>
                </form>
              </>
            )}

            {mode === "register" && step === 1 && (
              <button onClick={() => setStep(2)} className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2.5 rounded-xl transition-colors">
                Continue as {roles.find((r) => r.id === selectedRole)?.label}
              </button>
            )}

            <p className="text-center text-xs text-gray-400 mt-4">
              By continuing, you agree to AcademiaConnect's{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">Terms of Service</span> and{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">Privacy Policy</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
