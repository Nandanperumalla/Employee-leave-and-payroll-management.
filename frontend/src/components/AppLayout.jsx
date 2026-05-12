import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShieldAlert, 
  Briefcase, 
  CalendarMinus, 
  DollarSign, 
  ActivitySquare, 
  Settings, 
  LogOut,
  FileText
} from 'lucide-react';

export default function AppLayout({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const adminNavItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Manage Users', path: '/admin/users', icon: Users },
    { label: 'Role Management', path: '/admin/roles', icon: ShieldAlert },
    { label: 'Employees', path: '/admin/employees', icon: Briefcase },
    { label: 'Leave Overview', path: '/admin/leave', icon: CalendarMinus },
    { label: 'Payroll Overview', path: '/admin/payroll', icon: DollarSign },
    { label: 'Activity Logs', path: '/admin/activity', icon: ActivitySquare },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const hrNavItems = [
    { label: 'Dashboard', path: '/hr/dashboard', icon: LayoutDashboard },
    { label: 'Manage Employees', path: '/hr/employees', icon: Users },
    { label: 'Salary Structure', path: '/hr/salary', icon: Briefcase },
    { label: 'Process Payroll', path: '/hr/process-payroll', icon: DollarSign },
    { label: 'Payslips', path: '/hr/payslips', icon: CalendarMinus },
    { label: 'Payroll Reports', path: '/hr/reports', icon: ActivitySquare },
  ];

  const managerNavItems = [
    { label: 'Dashboard', path: '/manager/dashboard', icon: LayoutDashboard },
    { label: 'Pending Leaves', path: '/manager/pending-leaves', icon: CalendarMinus },
    { label: 'Leave History', path: '/manager/leave-history', icon: ActivitySquare },
    { label: 'Team Employees', path: '/manager/team', icon: Users },
    { label: 'Leave Summary', path: '/manager/summary', icon: FileText },
  ];

  const employeeNavItems = [
    { label: 'Dashboard', path: '/user/dashboard', icon: LayoutDashboard },
    { label: 'My Profile', path: '/user/profile', icon: Users },
    { label: 'Apply Leave', path: '/user/apply-leave', icon: CalendarMinus },
    { label: 'Leave Status', path: '/user/leave-status', icon: ActivitySquare },
    { label: 'Leave Balance', path: '/user/leave-balance', icon: FileText },
    { label: 'Payslips', path: '/user/payslips', icon: DollarSign },
    { label: 'Payroll History', path: '/user/payroll-history', icon: Settings },
  ];

  let navItems = adminNavItems;
  if (user?.role === 'HR') navItems = hrNavItems;
  if (user?.role === 'Manager') navItems = managerNavItems;
  if (user?.role === 'Employee') navItems = employeeNavItems;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Basic Sidebar */}
      <div className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col items-center sm:items-stretch transition-all duration-300 print:hidden">
        <div className="h-20 flex items-center justify-center px-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900 tracking-wide uppercase">
            {user.role} Portal
          </h1>
        </div>
        
        <div className="px-4 py-6 space-y-2 flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
          <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Navigation
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-3 py-3 text-sm font-medium rounded-md group transition-colors duration-200 ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10 print:hidden">
          <h2 className="text-xl font-semibold text-gray-800 capitalize">
            {location.pathname.split('/')[2] ? location.pathname.split('/')[2].replace('-', ' ') : 'Dashboard'}
          </h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">
                {user?.username}
              </span>
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  {user?.role}
              </span>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 rounded-md transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <Outlet />
            </div>
        </main>
      </div>
    </div>
  );
}
