import { Bell, Briefcase, AlertTriangle, CheckCircle, BookOpen, MessageSquare, Award, Globe } from "lucide-react";

const notifications = [
  { id: 1, icon: <Briefcase size={16} />, color: "bg-blue-100 text-blue-700", title: "New internship matches your skill profile", body: "Razorpay is looking for Full-Stack interns — 76% skill match. Deadline: Sep 15.", time: "2 hours ago", unread: true, category: "Opportunity" },
  { id: 2, icon: <AlertTriangle size={16} />, color: "bg-amber-100 text-amber-700", title: "Your skill assessment is incomplete", body: "Complete the Aptitude Test section to generate your full skill profile and improve match scores.", time: "1 day ago", unread: true, category: "Action Required" },
  { id: 3, icon: <MessageSquare size={16} />, color: "bg-violet-100 text-violet-700", title: "Industry mentor sent feedback", body: "Rajesh Kumar (Infosys) reviewed your Sprint 1 work. Rating: 4/5 — great progress!", time: "2 days ago", unread: true, category: "Feedback" },
  { id: 4, icon: <CheckCircle size={16} />, color: "bg-emerald-100 text-emerald-700", title: "Your application was shortlisted!", body: "Amazon has shortlisted you for the SDE Intern position. Interview scheduling expected this week.", time: "3 days ago", unread: false, category: "Application Update" },
  { id: 5, icon: <BookOpen size={16} />, color: "bg-cyan-100 text-cyan-700", title: "New FDP available: Azure Cloud for Educators", body: "A new Faculty Development Program on Azure Cloud is now open. Share with your faculty.", time: "4 days ago", unread: false, category: "Learning" },
  { id: 6, icon: <Globe size={16} />, color: "bg-indigo-100 text-indigo-700", title: "New industry project available", body: "Flipkart published a Demand Forecasting project for student teams. Applications open.", time: "5 days ago", unread: false, category: "Opportunity" },
  { id: 7, icon: <Award size={16} />, color: "bg-emerald-100 text-emerald-700", title: "Certificate verified ✓", body: "Your Oracle Java SE 11 certificate has been verified and added to your digital portfolio.", time: "1 week ago", unread: false, category: "Verification" },
];

const categoryColors: Record<string, string> = {
  "Action Required": "badge-red",
  "Opportunity": "badge-blue",
  "Application Update": "badge-green",
  "Feedback": "badge-purple",
  "Learning": "badge-cyan",
  "Verification": "badge-green",
};

export default function Notifications() {
  const unreadCount = notifications.filter((n) => n.unread).length;
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500 text-sm mt-0.5">{unreadCount} unread</p>
        </div>
        <button className="text-blue-600 text-sm hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className={`bg-white rounded-2xl border shadow-sm p-4 flex gap-4 transition-all ${n.unread ? "border-blue-100" : "border-gray-100"}`}>
            <div className={`w-9 h-9 rounded-xl ${n.color} flex items-center justify-center flex-shrink-0`}>{n.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="font-semibold text-gray-900 text-sm leading-tight">{n.title}</div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {n.unread && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                  <span className="text-xs text-gray-400 whitespace-nowrap">{n.time}</span>
                </div>
              </div>
              <p className="text-gray-500 text-xs mt-1 leading-relaxed">{n.body}</p>
              <span className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full ${categoryColors[n.category] || "badge-blue"}`}>{n.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
