import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import VerifyCertificatePage from "./pages/VerifyCertificatePage";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import TrainerDashboard from "./pages/TrainerDashboard";
import PortalLayout from "./layouts/PortalLayout";
import StudentPortalHome from "./pages/student/StudentPortalHome";
import AttendancePortalPage from "./pages/student/AttendancePortalPage";
import TimetablePage from "./pages/student/TimetablePage";
import AnnouncementsPage from "./pages/student/AnnouncementsPage";
import ExamsPage from "./pages/student/ExamsPage";
import FeesPortalPage from "./pages/student/FeesPortalPage";
import LeavePage from "./pages/student/LeavePage";
import MessagesPage from "./pages/student/MessagesPage";
import CalendarPage from "./pages/student/CalendarPage";
import TraineeProfilePage from "./pages/trainee/TraineeProfilePage";
import StudentsPage from "./pages/admin/StudentsPage";

// ─── New Admin Pages ─────────────────────────────────────────────────────────
import CoursesPage from "./pages/admin/CoursesPage";
import FeesPage from "./pages/admin/FeesPage";
import BatchesPage from "./pages/admin/BatchesPage";
import AttendancePage from "./pages/admin/AttendancePage";
import EnquiriesPage from "./pages/admin/EnquiriesPage";
import PlacementsPage from "./pages/admin/PlacementsPage";
import CertificatesPage from "./pages/admin/CertificatesPage";
import ReportsPage from "./pages/admin/ReportsPage";

// ─── New Trainer Pages ───────────────────────────────────────────────────────
import TrainerAttendancePage from "./pages/trainer/TrainerAttendancePage";
import TrainerModulesPage from "./pages/trainer/TrainerModulesPage";
import TrainerChallengesPage from "./pages/trainer/TrainerChallengesPage";

// ─── New Student Pages ───────────────────────────────────────────────────────
import StudentModulesPage from "./pages/student/StudentModulesPage";
import StudentChallengesPage from "./pages/student/StudentChallengesPage";
import StudentCertificatesPage from "./pages/student/StudentCertificatesPage";

const student = ["student"];
const trainer = ["trainer"];
const admin = ["admin", "super_admin"];
const superAdmin = ["super_admin"];

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/verify/:id" element={<VerifyCertificatePage />} />

      {/* Legacy redirects */}
      <Route path="/dashboard/trainee/*" element={<Navigate to="/dashboard/student" replace />} />
      <Route path="/dashboard/management" element={<Navigate to="/dashboard/super-admin" replace />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* ── Super Admin ── */}
        <Route
          path="/dashboard/super-admin"
          element={
            <ProtectedRoute allowedRoles={[...superAdmin]}>
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ── Admin ── */}
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/students"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <StudentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/courses"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <CoursesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/batches"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <BatchesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/fees"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <FeesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/attendance"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <AttendancePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/enquiries"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <EnquiriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/placements"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <PlacementsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/certificates"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <CertificatesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/reports"
          element={
            <ProtectedRoute allowedRoles={[...admin]}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />

        {/* ── Trainer ── */}
        <Route
          path="/dashboard/trainer"
          element={
            <ProtectedRoute allowedRoles={[...trainer]}>
              <TrainerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/trainer/attendance"
          element={
            <ProtectedRoute allowedRoles={[...trainer]}>
              <TrainerAttendancePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/trainer/modules"
          element={
            <ProtectedRoute allowedRoles={[...trainer]}>
              <TrainerModulesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/trainer/challenges"
          element={
            <ProtectedRoute allowedRoles={[...trainer]}>
              <TrainerChallengesPage />
            </ProtectedRoute>
          }
        />

        {/* ── Student Portal ── */}
        <Route
          element={
            <ProtectedRoute allowedRoles={[...student]}>
              <PortalLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard/student" element={<StudentPortalHome />} />
          <Route path="/dashboard/student/attendance" element={<AttendancePortalPage />} />
          <Route path="/dashboard/student/timetable" element={<TimetablePage />} />
          <Route path="/dashboard/student/announcements" element={<AnnouncementsPage />} />
          <Route path="/dashboard/student/exams" element={<ExamsPage />} />
          <Route path="/dashboard/student/fees" element={<FeesPortalPage />} />
          <Route path="/dashboard/student/leave" element={<LeavePage />} />
          <Route path="/dashboard/student/messages" element={<MessagesPage />} />
          <Route path="/dashboard/student/calendar" element={<CalendarPage />} />
          <Route path="/dashboard/student/profile" element={<TraineeProfilePage />} />
          <Route path="/dashboard/student/modules" element={<StudentModulesPage />} />
          <Route path="/dashboard/student/challenges" element={<StudentChallengesPage />} />
          <Route path="/dashboard/student/certificates" element={<StudentCertificatesPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
