import { Users, CalendarMinus, DollarSign, Activity } from 'lucide-react';
import StatCard from '../components/StatCard';

export default function Dashboard({ user }) {
  // Mock data for dashboard
  const stats = [
    { title: 'Total Employees', value: '142', icon: Users, color: 'text-blue-600', bg: 'bg-cyan-500/20 text-blue-900' },
    { title: 'Pending Leaves', value: '12', icon: CalendarMinus, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Processed Payroll', value: '$45,200', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'System Status', value: 'Active', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>
      
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Welcome to {user.role} Portal</h3>
        <p className="text-gray-500">
          From here you can manage your daily HR tasks depending on your role permissions.
        </p>
      </div>
    </div>
  );
}
