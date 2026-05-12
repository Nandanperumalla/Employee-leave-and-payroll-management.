import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function PayrollHistory() {
  const [payrolls, setPayrolls] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    api.get(`/payroll/${user.employeeId}`)
       .then(res => setPayrolls(res.data))
       .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-t-8 border-gray-900">
      <h2 className="text-2xl font-black text-gray-900 mb-6 border-b pb-4">Secured Payroll Trx Ledger</h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-widest text-gray-500">Trx ID</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-widest text-gray-500">Locked Base</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-widest text-gray-500">Bonuses</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-widest text-gray-500">Penalties</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-widest text-gray-900">Total Net Yield</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 font-mono">
            {payrolls.length === 0 && <tr><td colSpan="5" className="text-center p-8">No historical data available.</td></tr>}
            {payrolls.map((p, i) => (
              <tr key={i} className="hover:bg-blue-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-bold">{p.Payroll_ID}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">${p.Basic_Salary}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 text-right">+${p.Allowance}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 text-right">-${p.Deduction}</td>
                <td className="px-6 py-4 whitespace-nowrap text-lg text-gray-900 font-black text-right">${p.Net_Salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
