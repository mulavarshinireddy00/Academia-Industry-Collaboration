import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, User, BookOpen, Target, Compass, GraduationCap,
  Briefcase, ClipboardList, Award, FileText, Bell, Settings,
  ChevronLeft, ChevronRight, LogOut, Menu, X, Building2,
  BarChart3, Users, Globe, Lightbulb, Microscope, MessageSquare,
  TrendingUp, Shield, Search, Layers, ChevronDown
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  children?: { label: string; path: string }[];
}

const studentNav: NavItem[] = [
  { label: "Dashboard", path: "/student", icon: <LayoutDashboard size={18} /> },
  { label: "Skill Assessment", path: "/student/assessment", icon: <Target size={18} /> },
  { label: "Skill Profile", path: "/student/profile", icon: <User size={18} /> },
  { label: "Skill Gap Analysis", path: "/student/skill-gap", icon: <BarChart3 size={18} /> },
  { label: "Career Guidance", path: "/student/career", icon: <Compass size={18} /> },
  { label: "Learning & Training", path: "/student/learning", icon: <BookOpen size={18} /> },
  { label: "Internship Portal", path: "/student/internships", icon: <Briefcase size={18} /> },
  { label: "Internship Tracking", path: "/student/internship-tracking", icon: <ClipboardList size={18} /> },
  { label: "Placement Portal", path: "/student/jobs", icon: <Building2 size={18} /> },
  { label: "Application Tracker", path: "/student/applications", icon: <ClipboardList size={18} /> },
  { label: "Digital Portfolio", path: "/student/portfolio", icon: <Award size={18} /> },
  { label: "Documents", path: "/student/documents", icon: <FileText size={18} /> },
  { label: "Notifications", path: "/student/notifications", icon: <Bell size={18} /> },
];

const academicianNav: NavItem[] = [
  { label: "Dashboard", path: "/academician", icon: <LayoutDashboard size={18} /> },
  { label: "Faculty Internships", path: "/academician/internships", icon: <Briefcase size={18} /> },
  { label: "Industrial Training", path: "/academician/training", icon: <GraduationCap size={18} /> },
  { label: "Faculty Dev Programs", path: "/academician/fdp", icon: <BookOpen size={18} /> },
  { label: "Consultancy", path: "/academician/consultancy", icon: <Lightbulb size={18} /> },
  { label: "Research Collab", path: "/academician/research", icon: <Microscope size={18} /> },
  { label: "Industry Projects", path: "/academician/projects", icon: <Layers size={18} /> },
  { label: "Mentorship", path: "/academician/mentorship", icon: <MessageSquare size={18} /> },
  { label: "My Applications", path: "/academician/applications", icon: <ClipboardList size={18} /> },
];

const industryNav: NavItem[] = [
  { label: "Dashboard", path: "/industry", icon: <LayoutDashboard size={18} /> },
  { label: "Company Profile", path: "/industry/profile", icon: <Building2 size={18} /> },
  { label: "Skill Requirements", path: "/industry/skills", icon: <Target size={18} /> },
  { label: "Internships", path: "/industry/internships", icon: <Briefcase size={18} /> },
  { label: "Jobs & Placement", path: "/industry/jobs", icon: <Building2 size={18} /> },
  { label: "Training Programs", path: "/industry/training", icon: <BookOpen size={18} /> },
  { label: "Innovation Challenges", path: "/industry/challenges", icon: <Lightbulb size={18} /> },
  { label: "Research Collab", path: "/industry/research", icon: <Microscope size={18} /> },
  { label: "Candidate Search", path: "/industry/candidates", icon: <Search size={18} /> },
  { label: "Applications", path: "/industry/applications", icon: <ClipboardList size={18} /> },
  { label: "Analytics", path: "/industry/analytics", icon: <BarChart3 size={18} /> },
];

const institutionNav: NavItem[] = [
  { label: "Dashboard", path: "/institution", icon: <LayoutDashboard size={18} /> },
  { label: "Student Analytics", path: "/institution/students", icon: <Users size={18} /> },
  { label: "Skill Gap Analytics", path: "/institution/skill-gaps", icon: <BarChart3 size={18} /> },
  { label: "Internship Analytics", path: "/institution/internships", icon: <Briefcase size={18} /> },
  { label: "Placement Analytics", path: "/institution/placements", icon: <TrendingUp size={18} /> },
  { label: "Industry Demand", path: "/institution/demand", icon: <Globe size={18} /> },
  { label: "Partnerships", path: "/institution/partnerships", icon: <Building2 size={18} /> },
  { label: "Reports", path: "/institution/reports", icon: <FileText size={18} /> },
];

const roleConfig: Record<string, { nav: NavItem[]; label: string; color: string; accent: string }> = {
  student: { nav: studentNav, label: "Student Portal", color: "bg-blue-900", accent: "text-cyan-400" },
  academician: { nav: academicianNav, label: "Academician Portal", color: "bg-violet-900", accent: "text-violet-300" },
  industry: { nav: industryNav, label: "Industry Portal", color: "bg-emerald-900", accent: "text-emerald-300" },
  institution: { nav: institutionNav, label: "Institution Portal", color: "bg-amber-900", accent: "text-amber-300" },
};

const userConfig: Record<string, { name: string; org: string; avatar: string }> = {
  student: { name: "Arjun Sharma", org: "IIT Delhi • CSE • 2026", avatar: "AS" },
  academician: { name: "Dr. Priya Menon", org: "BITS Pilani • Dept. of CS", avatar: "PM" },
  industry: { name: "Infosys Ltd.", org: "IT Services • Verified ✓", avatar: "IN" },
  institution: { name: "VTU Belgaum", org: "Autonomous Institution", avatar: "VT" },
};

export default function Layout({ role, children }: { role: string; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const config = roleConfig[role] || roleConfig.student;
  const user = userConfig[role] || userConfig.student;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex h-full min-h-screen bg-[#F8FAFC]">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-30 flex flex-col transition-all duration-300 ${config.color}
          ${collapsed ? "w-16" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo area */}
        <div className={`flex items-center gap-3 px-4 py-4 border-b border-white/10 ${collapsed ? "justify-center" : ""}`}>
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold font-display">AC</span>
          </div>
          {!collapsed && (
            <div>
              <div className="text-white text-sm font-bold font-display leading-tight">AcademiaConnect</div>
              <div className={`text-xs ${config.accent} font-medium`}>{config.label}</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {config.nav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-150
                ${isActive(item.path)
                  ? "bg-white/20 text-white font-semibold"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
                }
                ${collapsed ? "justify-center" : ""}`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* User area */}
        {!collapsed && (
          <div className="px-4 py-3 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {user.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-semibold truncate">{user.name}</div>
                <div className="text-white/60 text-xs truncate">{user.org}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <button onClick={() => navigate("/")} className="flex items-center gap-1.5 text-white/60 hover:text-white text-xs transition-colors">
                <LogOut size={13} />
                <span>Sign Out</span>
              </button>
              <span className="text-white/20 mx-1">|</span>
              <Link to={`/${role}/settings`} className="text-white/60 hover:text-white text-xs transition-colors">Settings</Link>
            </div>
          </div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-gray-200 items-center justify-center shadow-sm hover:shadow-md transition-shadow z-10"
        >
          {collapsed ? <ChevronRight size={12} className="text-gray-600" /> : <ChevronLeft size={12} className="text-gray-600" />}
        </button>
      </aside>

      {/* Main content */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${collapsed ? "lg:ml-16" : "lg:ml-64"}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4">
          <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu size={20} className="text-gray-600" />
          </button>

          <div className="flex-1" />

          {/* Notification */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Bell size={18} className="text-gray-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Role switcher */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg px-3 py-1.5 text-sm text-gray-600">
            <span className="font-medium capitalize">{role}</span>
            <ChevronDown size={14} />
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
