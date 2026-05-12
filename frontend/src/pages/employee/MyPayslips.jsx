import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function MyPayslips() {
  const [payslips, setPayslips] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    api.get(`/payroll/slips/${user.employeeId}`)
       .then(res => setPayslips(res.data))
       .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800 tracking-wide">Monthly Generated Payslips</h2>
        <button onClick={() => window.print()} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition flex items-center print:hidden">
            Download Physical Copies
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:block">
          {payslips.length === 0 ? (
              <p className="text-gray-500 font-medium">No payslips currently reside in your vault.</p>
          ) : (
              payslips.map((slip, i) => (
                 <div key={i} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                     <div className="flex justify-between border-b pb-4 mb-4">
                         <div>
                             <h4 className="font-black text-xl text-gray-900">Payslip Certificate</h4>
                         </div>
                         <div className="text-right">
                             <span className="bg-cyan-500/20 text-blue-900 text-blue-800 text-xs font-bold uppercase px-2 py-1 rounded">Disbursed</span>
                         </div>
                     </div>
                     
                     <div className="space-y-3 mb-6">
                         <div className="flex justify-between">
                             <span className="text-gray-500 font-medium text-sm">Lock Base Salary</span>
                             <span className="font-bold text-gray-800">${slip.Basic_Salary}</span>
                         </div>
                         <div className="flex justify-between">
                             <span className="text-gray-500 font-medium text-sm">Bonuses & Allowances (+)</span>
                             <span className="font-bold text-emerald-600">+${slip.Allowance}</span>
                         </div>
                         <div className="flex justify-between">
                             <span className="text-gray-500 font-medium text-sm">Leave Penalties (-)</span>
                             <span className="font-bold text-red-600">-${slip.Deduction}</span>
                         </div>
                     </div>
                     
                     <div className="bg-gray-50 p-4 rounded-md flex justify-between items-center border border-gray-200">
                         <span className="font-black uppercase tracking-widest text-sm text-gray-500">Net Processed</span>
                         <span className="text-2xl font-black text-blue-700">${slip.Net_Salary}</span>
                     </div>
                 </div> 
              ))
          )}
      </div>
    </div>
  );
}
