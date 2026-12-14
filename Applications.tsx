import { useState } from "react";
import { CheckCircle, Clock, XCircle, Circle, Bell } from "lucide-react";

const internshipApps = [
  {
    company: "Infosys", role: "Software Development Intern", logo: "IN", logoBg: "bg-blue-900",
    appliedDate: "Jul 15, 2025", currentStage: "Internship Started",
    stages: ["Applied", "Under Review", "Shortlisted", "Interview", "Selected", "Internship Started", "Completed"],
    activeIdx: 5, notification: "Internship is active. Week 2 of 12."
  },
  {
    company: "Amazon", role: "SDE Intern", logo: "AM", logoBg: "bg-amber-700",
    appliedDate: "Jul 28, 2025", currentStage: "Shortlisted",
    stages: ["Applied", "Under Review", "Shortlisted", "Interview", "Selected", "Internship Started", "Completed"],
    activeIdx: 2, notification: "Shortlisted! Expect interview scheduling this week."
  },
  {
    company: "Flipkart", role: "Product Analytics Intern", logo: "FL", logoBg: "bg-yellow-600",
    appliedDate: "Jul 30, 2025", currentStage: "Rejected",
    stages: ["Applied", "Under Review", "Shortlisted", "Interview", "Selected"],
    activeIdx: -1, notification: "Application not progressed. Keep applying!"
  },
];

const jobApps = [
  {
    company: "Google India", role: "Software Engineer II", logo: "G", logoBg: "bg-red-600",
    appliedDate: "Aug 5, 2025", currentStage: "Screening",
    stages: ["Applied", "Screening", "Shortlisted", "Interview", "Selected"],
    activeIdx: 1, notification: "Online screening in progress. Expected: Aug 12."
  },
  {
    company: "Microsoft", role: "Software Development Engineer", logo: "MS", logoBg: "bg-blue-600",
    appliedDate: "Aug 8, 2025", currentStage: "Applied",
    stages: ["Applied", "Screening", "Shortlisted", "Interview", "Selected"],
    activeIdx: 0, notification: "Application submitted. Awaiting review."
  },
];

function AppTimeline({ app }: { app: typeof internshipApps[0] }) {
  const isRejected = app.currentStage === "Rejected";
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl ${app.logoBg} text-white flex items-center justify-center font-bold text-xs flex-shrink-0`}>{app.logo}</div>
        <div className="flex-1 min-w-0">
          <div className="font-display font-semibold text-gray-900 text-sm">{app.role}</div>
          <div className="text-gray-500 text-xs">{app.company} · Applied {app.appliedDate}</div>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${isRejected ? "badge-red" : "badge-blue"}`}>
          {app.currentStage}
        </span>
      </div>

      {/* Stage dots */}
      <div className="flex items-center gap-1 mb-3 overflow-x-auto pb-1">
        {app.stages.map((stage, i) => {
          const done = !isRejected && i <= app.activeIdx;
          const active = !isRejected && i === app.activeIdx;
          return (
            <div key={stage} className="flex items-center gap-1 flex-shrink-0">
              <div className="flex flex-col items-center">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs
                  ${active ? "bg-blue-700 text-white ring-2 ring-blue-200" : done ? "bg-blue-200 text-blue-700" : isRejected ? "bg-red-100 text-red-400" : "bg-gray-100 text-gray-400"}`}>
                  {done && !active ? <CheckCircle size={12} /> : active ? <Clock size={11} /> : isRejected ? <XCircle size={11} /> : <Circle size={11} />}
                </div>
                <div className="text-xs text-gray-400 mt-0.5 w-12 text-center leading-tight">{stage}</div>
              </div>
              {i < app.stages.length - 1 && (
                <div className={`h-0.5 w-4 mb-3 rounded-full flex-shrink-0 ${done && i < app.activeIdx ? "bg-blue-200" : "bg-gray-100"}`} />
              )}
            </div>
          );
        })}
      </div>

      {app.notification && (
        <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
          <Bell size={12} className="text-blue-500 flex-shrink-0" />
          {app.notification}
        </div>
      )}
    </div>
  );
}

export default function Applications() {
  const [tab, setTab] = useState<"internships" | "jobs">("internships");

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Application Tracker</h1>
        <p className="text-gray-500 text-sm mt-1">Track all your internship and job applications in one place</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Applied", value: internshipApps.length + jobApps.length },
          { label: "Active", value: 3 },
          { label: "Shortlisted", value: 2 },
          { label: "Pending", value: 2 },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
            <div className="font-display text-xl font-bold text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
        {(["internships", "jobs"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium rounded-lg capitalize transition-all ${tab === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
            {t} ({t === "internships" ? internshipApps.length : jobApps.length})
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {(tab === "internships" ? internshipApps : jobApps).map((app) => (
          <AppTimeline key={app.role} app={app} />
        ))}
      </div>
    </div>
  );
}
