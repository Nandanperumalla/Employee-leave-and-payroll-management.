import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Payroll({ user }) {
  const [payrolls, setPayrolls] = useState([]);

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        let res;
        if (['HR', 'Admin'].includes(user.role)) {
            res = await api.get('/payroll');
        } else {
            res = await api.get(`/payroll/slips/${user.employeeId}`);
        }
        setPayrolls(res.data);
      } catch (err) {
        console.error('Failed to fetch payroll', err);
      }
    };
    fetchPayroll();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Payroll & Payslips</h2>
        {['HR', 'Admin'].includes(user.role) && (
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
              Process Payroll
            </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payroll ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee ID</th>
              {['HR', 'Admin'].includes(user.role) && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Base Salary</th>
              )}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Net Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Processed</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {payrolls.length === 0 ? (
              <tr><td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">No payroll records found.</td></tr>
            ) : payrolls.map(p => (
              <tr key={p.Payroll_ID || i}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                    {p.Payroll_ID ? `...${String(p.Payroll_ID).slice(-8)}` : 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">...{String(p.Emp_ID).slice(-8)}</td>
                {['HR', 'Admin'].includes(user.role) && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${p.Basic_Salary || 0}</td>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-black text-blue-700">${p.Net_Salary || 0}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Not Tracked
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <span className="text-gray-500 italic">Archived</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
