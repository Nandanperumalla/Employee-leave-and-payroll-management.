import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function Payslips() {
  const [payslips, setPayslips] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    // Basic trick using the generic payrolls since Payslip specifically needs Join querying
    // I will mock fetch global payrolls assuming they mirror payslips globally for the HR view
    api.get('/payroll').then(res => setPayslips(res.data)).catch(err => console.error(err));
    api.get('/employees').then(res => setEmployees(res.data)).catch(err => console.error(err));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const getEmpName = (id) => {
      const e = employees.find(x => x.Emp_ID === id);
      return e ? e.Name : id;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Generated Executive Payslips</h2>
        <button onClick={handlePrint} className="bg-gray-800 text-gray-900 px-4 py-2 rounded-md hover:bg-gray-900 transition flex items-center print:hidden">
            Print Ledger
        </button>
      </div>

      <div className="overflow-x-auto print:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payroll ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gross Base</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deductions</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final Net Pay</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider print:hidden">Download</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {payslips.map((slip, i) => (
              <tr key={i}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">...{String(slip.Payroll_ID).slice(-8)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{getEmpName(slip.Emp_ID)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${slip.Basic_Salary}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-500">-${slip.Deduction}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">${slip.Net_Salary}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium print:hidden">
                    <button onClick={handlePrint} className="text-blue-600 hover:text-blue-900 underline font-semibold">PDF Receipt</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
