import { CalendarMinus, ShieldAlert, CheckCircle, DollarSign } from 'lucide-react';
import StatCard from '../../components/StatCard';
import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function EmployeeDashboard() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    api.get('/me/dashboard')
       .then(res => setCounts(res.data))
       .catch(err => console.error(err));
  }, []);

  const stats = [
    { title: 'Remaining Leave Balance', value: counts?.leaveBalance ?? '--', icon: CalendarMinus, color: 'text-blue-600', bg: 'bg-cyan-500/20 text-blue-900' },
    { title: 'Pending Leave Requests', value: counts?.pendingLeaves ?? 0, icon: ShieldAlert, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Approved Leaves', value: counts?.approvedLeaves ?? 0, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'Latest Net Salary', value: `$${counts?.latestSalary ?? 0}`, icon: DollarSign, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>
      
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mt-8 w-full max-w-4xl border-l-4 border-blue-600">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Welcome to your Personal Space</h3>
        <p className="text-gray-500">
          From this portal, you can monitor your attendance, securely apply for absences, and download historical payslips. As an employee, you only possess structural access to your personal operations mapped natively to your account ID.
        </p>
      </div>
    </div>
  );
}
