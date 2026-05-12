import { Users, Briefcase, CalendarMinus, DollarSign, UserCog, UserCheck } from 'lucide-react';
import StatCard from '../components/StatCard';
import { useState, useEffect } from 'react';
import api from '../services/api';

export default function AdminDashboard({ user }) {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    // Fetch live dashboard counts from our API
    api.get('/admin/dashboard')
       .then(res => setCounts(res.data))
       .catch(err => console.error(err));
  }, []);

  const stats = [
    { title: 'Total Users', value: counts?.totalUsers || 0, icon: Users, color: 'text-blue-600', bg: 'bg-cyan-500/20 text-blue-900' },
    { title: 'Total Employees', value: counts?.totalEmployees || 0, icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { title: 'Total HR', value: counts?.totalHR || 0, icon: UserCheck, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Total Managers', value: counts?.totalManagers || 0, icon: UserCog, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Pending Leaves', value: counts?.pendingLeaves || 0, icon: CalendarMinus, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Payroll Records', value: counts?.payrollRecords || 0, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>
      
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mt-8">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome to Secure Admin Terminal</h3>
        <p className="text-gray-500">
          From here you hold highest-level control over user accounts, permissions, and system configurations.
        </p>
      </div>
    </div>
  );
}
