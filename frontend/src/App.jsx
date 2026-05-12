import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AppLayout from './components/AppLayout';
import Employees from './pages/Employees';
import Leaves from './pages/Leaves';
import Payroll from './pages/Payroll';
import AdminDashboard from './pages/AdminDashboard';
import ManageUsers from './pages/ManageUsers';
import RoleManagement from './pages/RoleManagement';
import ActivityLogs from './pages/ActivityLogs';
import Settings from './pages/Settings';

import HRDashboard from './pages/hr/HRDashboard';
import ManageEmployeesHR from './pages/hr/ManageEmployeesHR';
import SalaryStructure from './pages/hr/SalaryStructure';
import ProcessPayroll from './pages/hr/ProcessPayroll';
import Payslips from './pages/hr/Payslips';
import PayrollReports from './pages/hr/PayrollReports';

import ManagerDashboard from './pages/manager/ManagerDashboard';
import PendingLeaves from './pages/manager/PendingLeaves';
import LeaveHistory from './pages/manager/LeaveHistory';
import TeamEmployees from './pages/manager/TeamEmployees';
import LeaveSummary from './pages/manager/LeaveSummary';

import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import MyProfile from './pages/employee/MyProfile';
import ApplyLeave from './pages/employee/ApplyLeave';
import LeaveStatus from './pages/employee/LeaveStatus';
import LeaveBalance from './pages/employee/LeaveBalance';
import MyPayslips from './pages/employee/MyPayslips';
import PayrollHistory from './pages/employee/PayrollHistory';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Basic persistent login logic
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <Router>
      <Routes>
        {/* Unauthenticated routes */}
        <Route 
          path="/login" 
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} 
        />

        {/* Authenticated routes */}
        <Route 
          path="/" 
          element={user ? <AppLayout user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
        >
          <Route index element={<Navigate to={user?.role === 'Manager' ? "/manager/dashboard" : (user?.role === 'HR' ? "/hr/dashboard" : (user?.role === 'Employee' ? "/user/dashboard" : "/admin/dashboard"))} />} />
          <Route path="dashboard" element={<Navigate to={user?.role === 'Manager' ? "/manager/dashboard" : (user?.role === 'HR' ? "/hr/dashboard" : (user?.role === 'Employee' ? "/user/dashboard" : "/admin/dashboard"))} />} />
          {/* Admin routes */}
          <Route path="admin/dashboard" element={<AdminDashboard user={user} />} />
          <Route path="admin/users" element={<ManageUsers user={user} />} />
          <Route path="admin/roles" element={<RoleManagement user={user} />} />
          <Route path="admin/employees" element={<Employees user={user} />} />
          <Route path="admin/leave" element={<Leaves user={user} />} />
          <Route path="admin/payroll" element={<Payroll user={user} />} />
          <Route path="admin/activity" element={<ActivityLogs user={user} />} />
          <Route path="admin/settings" element={<Settings user={user} />} />

          {/* HR routes */}
          <Route path="hr/dashboard" element={<HRDashboard user={user} />} />
          <Route path="hr/employees" element={<ManageEmployeesHR user={user} />} />
          <Route path="hr/salary" element={<SalaryStructure user={user} />} />
          <Route path="hr/process-payroll" element={<ProcessPayroll user={user} />} />
          <Route path="hr/payslips" element={<Payslips user={user} />} />
          <Route path="hr/reports" element={<PayrollReports user={user} />} />

          {/* Manager routes */}
          <Route path="manager/dashboard" element={<ManagerDashboard user={user} />} />
          <Route path="manager/pending-leaves" element={<PendingLeaves user={user} />} />
          <Route path="manager/leave-history" element={<LeaveHistory user={user} />} />
          <Route path="manager/team" element={<TeamEmployees user={user} />} />
          <Route path="manager/summary" element={<LeaveSummary user={user} />} />

          {/* Employee routes */}
          <Route path="user/dashboard" element={<EmployeeDashboard user={user} />} />
          <Route path="user/profile" element={<MyProfile user={user} />} />
          <Route path="user/apply-leave" element={<ApplyLeave user={user} />} />
          <Route path="user/leave-status" element={<LeaveStatus user={user} />} />
          <Route path="user/leave-balance" element={<LeaveBalance user={user} />} />
          <Route path="user/payslips" element={<MyPayslips user={user} />} />
          <Route path="user/payroll-history" element={<PayrollHistory user={user} />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
