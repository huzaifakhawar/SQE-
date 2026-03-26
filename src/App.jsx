import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import AppLayout from './layouts/AppLayout';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import SubmitTopic from './pages/student/SubmitTopic';
import MyTopics from './pages/student/MyTopics';
import UploadReport from './pages/student/UploadReport';
import MyResults from './pages/student/MyResults';

// Supervisor pages
import SupervisorDashboard from './pages/supervisor/Dashboard';
import AssignedTopics from './pages/supervisor/AssignedTopics';
import ProposeSchedule from './pages/supervisor/ProposeSchedule';
import ReportReview from './pages/supervisor/ReportReview';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AllTopics from './pages/admin/AllTopics';
import UserManagement from './pages/admin/UserManagement';
import AllocateSupervisor from './pages/admin/AllocateSupervisor';
import AllocationList from './pages/admin/AllocationList';

// Committee pages
import CommitteeDashboard from './pages/committee/Dashboard';
import EvalSchedule from './pages/committee/EvalSchedule';
import MarksEntry from './pages/committee/MarksEntry';
import FinalGrades from './pages/committee/FinalGrades';

// Notifications (shared)
import Notifications from './pages/Notifications';

const RoleRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const routes = { student: '/student/dashboard', supervisor: '/supervisor/dashboard', admin: '/admin/dashboard', committee: '/committee/dashboard' };
  return <Navigate to={routes[user.role] || '/login'} replace />;
};

export default function App() {
  return (
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm, token: { colorPrimary: '#6366f1', borderRadius: 8, fontFamily: 'Inter, sans-serif' } }}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<RoleRedirect />} />

            {/* Student */}
            <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><AppLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="submit-topic" element={<SubmitTopic />} />
              <Route path="my-topics" element={<MyTopics />} />
              <Route path="upload-report" element={<UploadReport />} />
              <Route path="my-results" element={<MyResults />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>

            {/* Supervisor */}
            <Route path="/supervisor" element={<ProtectedRoute allowedRoles={['supervisor']}><AppLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<SupervisorDashboard />} />
              <Route path="assigned-topics" element={<AssignedTopics />} />
              <Route path="propose-schedule" element={<ProposeSchedule />} />
              <Route path="report-review" element={<ReportReview />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>

            {/* Admin */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AppLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="all-topics" element={<AllTopics />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="allocate" element={<AllocateSupervisor />} />
              <Route path="allocation-list" element={<AllocationList />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>

            {/* Committee */}
            <Route path="/committee" element={<ProtectedRoute allowedRoles={['committee']}><AppLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<CommitteeDashboard />} />
              <Route path="schedule" element={<EvalSchedule />} />
              <Route path="marks-entry" element={<MarksEntry />} />
              <Route path="final-grades" element={<FinalGrades />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ConfigProvider>
  );
}
