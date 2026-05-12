import { CalendarMinus, ShieldAlert, CheckCircle, Clock } from 'lucide-react';
import StatCard from '../../components/StatCard';
import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ManagerDashboard() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    api.get('/manager/dashboard')
       .then(res => setCounts(res.data))
       .catch(err => console.error(err));
  }, []);

  const stats = [
    { title: 'Pending Leave Requests', value: counts?.pending || 0, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Approved Leaves', value: counts?.approved || 0, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'Rejected Leaves', value: counts?.rejected || 0, icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-100' },
    { title: 'Employees on Leave Today', value: counts?.onLeaveToday || 0, icon: CalendarMinus, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>
      
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mt-8 w-full max-w-4xl">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome to your Manager Hub</h3>
        <p className="text-gray-500">
          From this portal, you can monitor and dictate Leave approvals specifically for personnel assigned to your Department. You are currently restricted from seeing cross-departmental operations outside of your direct supervision logic.
        </p>
      </div>
    </div>
  );
}
