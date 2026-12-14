import { CheckCircle, Clock, Circle, Star, MessageSquare, Award } from "lucide-react";

const timeline = [
  { label: "Applied", date: "Jul 15, 2025", done: true, desc: "Application submitted successfully" },
  { label: "Under Review", date: "Jul 18, 2025", done: true, desc: "Application reviewed by HR team" },
  { label: "Shortlisted", date: "Jul 22, 2025", done: true, desc: "Shortlisted for technical round" },
  { label: "Interview", date: "Aug 2, 2025", done: true, desc: "Technical interview completed — 2 rounds" },
  { label: "Selected", date: "Aug 8, 2025", done: true, desc: "Offer letter received and accepted" },
  { label: "Internship Started", date: "Aug 15, 2025", done: true, desc: "Joined Infosys, Pune campus" },
  { label: "Completed", date: "Nov 15, 2025", done: false, desc: "Expected completion date" },
];

const tasks = [
  { title: "Setup development environment", status: "Done", due: "Aug 16" },
  { title: "Complete onboarding modules", status: "Done", due: "Aug 18" },
  { title: "Sprint 1 — Authentication Module", status: "In Progress", due: "Aug 30" },
  { title: "Code review with mentor", status: "Upcoming", due: "Sep 3" },
  { title: "Mid-internship assessment", status: "Upcoming", due: "Sep 15" },
];

const feedbacks = [
  { from: "Rajesh Kumar (Mentor)", date: "Aug 20", rating: 4, comment: "Arjun has quickly adapted to the team's workflow. Code quality is good. Needs to improve SQL query optimization — recommend practicing complex join scenarios." },
];

export default function InternshipTracking() {
  const progress = Math.round((timeline.filter((t) => t.done).length / timeline.length) * 100);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Internship Tracker</h1>
        <p className="text-gray-500 text-sm mt-1">Software Development Intern · Infosys Limited · Pune</p>
      </div>

      {/* Header card */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-6 text-white grid md:grid-cols-4 gap-6">
        {[
          { label: "Start Date", value: "Aug 15, 2025" },
          { label: "End Date", value: "Nov 15, 2025" },
          { label: "Duration", value: "3 Months" },
          { label: "Mentor", value: "Rajesh Kumar" },
        ].map((i) => (
          <div key={i.label}>
            <div className="text-blue-200 text-xs uppercase tracking-wide mb-1">{i.label}</div>
            <div className="font-semibold">{i.value}</div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-display font-bold text-gray-900">Overall Progress</span>
          <span className="text-blue-700 font-bold">{progress}%</span>
        </div>
        <div className="bg-gray-100 rounded-full h-3">
          <div className="bg-blue-700 h-3 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Timeline */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display font-bold text-gray-900 mb-5">Application Timeline</h2>
          <div className="space-y-4">
            {timeline.map((step, i) => (
              <div key={step.label} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? "bg-blue-700 text-white" : "bg-gray-100 text-gray-400"}`}>
                    {step.done ? <CheckCircle size={14} /> : <Circle size={14} />}
                  </div>
                  {i < timeline.length - 1 && <div className={`w-0.5 flex-1 mt-1 ${step.done ? "bg-blue-200" : "bg-gray-100"}`} style={{ minHeight: 20 }} />}
                </div>
                <div className="pb-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-semibold ${step.done ? "text-gray-900" : "text-gray-400"}`}>{step.label}</span>
                    <span className="text-xs text-gray-400">{step.date}</span>
                  </div>
                  <p className={`text-xs mt-0.5 ${step.done ? "text-gray-500" : "text-gray-300"}`}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks + Feedback */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-display font-bold text-gray-900 mb-4">Tasks & Deliverables</h2>
            <div className="space-y-2.5">
              {tasks.map((task) => (
                <div key={task.title} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${task.status === "Done" ? "bg-emerald-500 text-white" : task.status === "In Progress" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
                    {task.status === "Done" && <CheckCircle size={12} />}
                    {task.status === "In Progress" && <Clock size={12} />}
                    {task.status === "Upcoming" && <Circle size={12} className="text-gray-400" />}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm ${task.status === "Done" ? "line-through text-gray-400" : "text-gray-800"}`}>{task.title}</div>
                  </div>
                  <span className="text-xs text-gray-400">{task.due}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mentor Feedback */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MessageSquare size={16} /> Mentor Feedback
            </h2>
            {feedbacks.map((f, i) => (
              <div key={i} className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-900">{f.from}</span>
                  <span className="text-xs text-blue-400">{f.date}</span>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} size={12} className={star <= f.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"} />
                  ))}
                </div>
                <p className="text-sm text-blue-800 leading-relaxed">{f.comment}</p>
              </div>
            ))}
          </div>

          {/* Certificate */}
          <div className="bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-2xl p-4 flex items-center gap-4">
            <Award size={32} className="text-amber-600 flex-shrink-0" />
            <div>
              <div className="font-semibold text-amber-900">Completion Certificate</div>
              <div className="text-xs text-amber-700 mt-0.5">Will be issued on Nov 15, 2025 upon successful completion</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
