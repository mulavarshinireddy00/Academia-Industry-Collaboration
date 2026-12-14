import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";

import Landing from "./pages/Landing";
import Auth from "./pages/Auth";

import StudentDashboard from "./pages/student/Dashboard";
import Assessment from "./pages/student/Assessment";
import SkillProfile from "./pages/student/SkillProfile";
import SkillGap from "./pages/student/SkillGap";
import CareerGuidance from "./pages/student/CareerGuidance";
import Learning from "./pages/student/Learning";
import Internships from "./pages/student/Internships";
import InternshipTracking from "./pages/student/InternshipTracking";
import Jobs from "./pages/student/Jobs";
import Applications from "./pages/student/Applications";
import Portfolio from "./pages/student/Portfolio";
import Documents from "./pages/student/Documents";
import Notifications from "./pages/student/Notifications";

import AcademicianDashboard from "./pages/academician/Dashboard";

import IndustryDashboard from "./pages/industry/Dashboard";
import CandidateSearch from "./pages/industry/CandidateSearch";

import InstitutionDashboard from "./pages/institution/Dashboard";

function StudentLayout({ children }: { children: React.ReactNode }) {
  return <Layout role="student">{children}</Layout>;
}
function AcademicianLayout({ children }: { children: React.ReactNode }) {
  return <Layout role="academician">{children}</Layout>;
}
function IndustryLayout({ children }: { children: React.ReactNode }) {
  return <Layout role="industry">{children}</Layout>;
}
function InstitutionLayout({ children }: { children: React.ReactNode }) {
  return <Layout role="institution">{children}</Layout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/auth/:role" element={<Auth />} />

        {/* Student */}
        <Route path="/student" element={<StudentLayout><StudentDashboard /></StudentLayout>} />
        <Route path="/student/assessment" element={<StudentLayout><Assessment /></StudentLayout>} />
        <Route path="/student/profile" element={<StudentLayout><SkillProfile /></StudentLayout>} />
        <Route path="/student/skill-gap" element={<StudentLayout><SkillGap /></StudentLayout>} />
        <Route path="/student/career" element={<StudentLayout><CareerGuidance /></StudentLayout>} />
        <Route path="/student/learning" element={<StudentLayout><Learning /></StudentLayout>} />
        <Route path="/student/internships" element={<StudentLayout><Internships /></StudentLayout>} />
        <Route path="/student/internship-tracking" element={<StudentLayout><InternshipTracking /></StudentLayout>} />
        <Route path="/student/jobs" element={<StudentLayout><Jobs /></StudentLayout>} />
        <Route path="/student/applications" element={<StudentLayout><Applications /></StudentLayout>} />
        <Route path="/student/portfolio" element={<StudentLayout><Portfolio /></StudentLayout>} />
        <Route path="/student/documents" element={<StudentLayout><Documents /></StudentLayout>} />
        <Route path="/student/notifications" element={<StudentLayout><Notifications /></StudentLayout>} />

        {/* Academician */}
        <Route path="/academician" element={<AcademicianLayout><AcademicianDashboard /></AcademicianLayout>} />
        <Route path="/academician/*" element={<AcademicianLayout><AcademicianDashboard /></AcademicianLayout>} />

        {/* Industry */}
        <Route path="/industry" element={<IndustryLayout><IndustryDashboard /></IndustryLayout>} />
        <Route path="/industry/candidates" element={<IndustryLayout><CandidateSearch /></IndustryLayout>} />
        <Route path="/industry/*" element={<IndustryLayout><IndustryDashboard /></IndustryLayout>} />

        {/* Institution */}
        <Route path="/institution" element={<InstitutionLayout><InstitutionDashboard /></InstitutionLayout>} />
        <Route path="/institution/*" element={<InstitutionLayout><InstitutionDashboard /></InstitutionLayout>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
