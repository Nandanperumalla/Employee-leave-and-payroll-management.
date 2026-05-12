import { Users, Briefcase, CalendarMinus, DollarSign, ListTodo, FileText } from 'lucide-react';
import StatCard from '../../components/StatCard';
import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function HRDashboard() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    // Fetch live dashboard counts from HR API
    api.get('/hr/dashboard')
       .then(res => setCounts(res.data))
       .catch(err => console.error(err));
  }, []);

  const stats = [
    { title: 'Total Employees', value: counts?.totalEmployees || 0, icon: Users, color: 'text-blue-600', bg: 'bg-cyan-500/20 text-blue-900' },
    { title: 'Payroll Processed This Month', value: counts?.payrollProcessed || 0, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'Payslips Generated', value: counts?.payslipsGenerated || 0, icon: FileText, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Pending Payroll Tasks', value: counts?.pendingPayrollTasks || 0, icon: ListTodo, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>
      
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mt-8 w-full max-w-4xl">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome to the Human Resources Operations Center</h3>
        <p className="text-gray-500">
          From here you can directly manage Employee Directory entries, handle live progressive Payroll disbursements, and audit generated Payslips. Notice that restricted protocols apply protecting employees who possess past payroll histories.
        </p>
      </div>
    </div>
  );
}
