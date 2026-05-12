import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function PayrollReports() {
  const [payrolls, setPayrolls] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    api.get('/payroll').then(res => setPayrolls(res.data)).catch(err => console.error(err));
    api.get('/employees').then(res => setEmployees(res.data)).catch(err => console.error(err));
  }, []);

  const totalDisbursed = payrolls.reduce((acc, curr) => acc + Number(curr.Net_Salary || 0), 0);
  const totalDeducted = payrolls.reduce((acc, curr) => acc + Number(curr.Deduction || 0), 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Financial Payroll Summary Report</h2>
      
      <div className="flex space-x-6 mb-8 border-b pb-6">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg flex-1">
              <p className="text-sm text-blue-600 font-bold uppercase tracking-wider">Total Net Disbursements</p>
              <h3 className="text-3xl font-extrabold text-blue-900 mt-2">${totalDisbursed.toFixed(2)}</h3>
          </div>
          <div className="bg-red-50 border border-red-200 p-4 rounded-lg flex-1">
              <p className="text-sm text-red-600 font-bold uppercase tracking-wider">Total Leave Deductions</p>
              <h3 className="text-3xl font-extrabold text-red-900 mt-2">${totalDeducted.toFixed(2)}</h3>
          </div>
      </div>

      <div className="overflow-x-auto">
        <h4 className="text-lg font-semibold text-gray-800 mb-4 block">Comprehensive Employee History</h4>
        <table className="min-w-full divide-y divide-gray-200 border border-gray-100">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">Trx ID</th>
              <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">Recorded Employee</th>
              <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">Allowances Applied</th>
              <th className="px-6 py-3 text-right text-xs font-bold uppercase tracking-wider">Settled Cost</th>
            </tr>
          </thead>
          <tbody className="bg-gray-50 divide-y divide-gray-200">
            {payrolls.map((p, i) => (
              <tr key={i} className="hover:bg-gray-100 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.Payroll_ID}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{employees.find(e => e.Emp_ID === p.Emp_ID)?.Name || "Unknown"}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${p.Allowance}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 text-right">${p.Net_Salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
